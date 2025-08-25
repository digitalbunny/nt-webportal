import {
    actionError,
    fakeNetwork,
    parseRequestData,
    serializeQueryParams,
    throwError,
} from "r3-utils/utils";
import { aiHttpClient, auth, smsHttpClient } from "~/utils/singletons";
import {
    type GenerateMockData,
    type GeneratorFunc,
    mockApiData,
} from "~/utils/api-request/mock.server";
import { redirectWithError, redirectWithSuccess } from "remix-toast";
import type { ErrorType } from "~/types";
import type { HttpClient } from "r3-utils/http-client";
import type { ParsedSearchParams } from "~/utils/url-search-params";
import { validateApiResponse } from "~/utils/api-request/data-validator.server";
import { ZodSchema } from "zod";

export enum TokenRequirement {
    REQUIRED = 1,
    NOT_REQUIRED = 0,
}

export enum HttpClientType {
    SMS = 1,
    AI = 2,
}

interface PostOptions<TData = unknown> {
    /**
     * A function to transform the form data before sending it in the request.
     * @param {TData} formData - The original form data.
     * @returns {object} - The transformed form data.
     */
    transformerFunc?: (formData: TData) => object;

    /**
     * A message to display upon a successful request.
     */
    successMessage?: string;

    /**
     * A URL to redirect to upon a successful request.
     */
    onSuccessRedirectUrl?: string;

    /**
     * A URL to redirect to upon a failed request.
     */
    onErrorRedirectUrl?: string;

    /**
     * A schema to validate the server response data.
     */
    responseValidationSchema?: ZodSchema;
    /**
     * A schema to validate the server response data.
     */
    isFormData?: boolean;
}

/**
 * ApiRequest class provides a wrapper for making HTTP requests to API endpoints.
 * It handles authentication, request formatting, response validation, and error handling.
 *
 * The class supports various HTTP methods (GET, POST, PUT, PATCH, DELETE) and includes
 * functionality for working with mock data during development or testing.
 *
 * @example
 * // Initialize an ApiRequest instance
 * const apiRequest = await ApiRequest.init(request);
 *
 * // Make a GET request
 * const data = await apiRequest.get('/api/users', userSchema);
 */
export class ApiRequest {
    /**
     * The authentication token used for API requests.
     * @private
     */
    #token?: string;

    /**
     * The original HTTP request object.
     * @private
     */
    #request: Request;

    /**
     * Determines whether an authentication token is required for API requests.
     * @private
     */
    #requireAuthToken = TokenRequirement.REQUIRED;

    /**
     * The HTTP client to use for requests.
     * @private
     */
    #httpClient: HttpClient;

    /**
     * Private constructor for ApiRequest class.
     * Use the static init() method to create instances.
     *
     * @param {Request} request - The original HTTP request object.
     * @param {TokenRequirement} requireToken - Determines if authentication token is required.
     * @param {HttpClientType} clientType - Determines the http client to use. Default is the SMS client
     * @private
     */
    private constructor(
        request: Request,
        clientType = HttpClientType.SMS,
        requireToken = TokenRequirement.REQUIRED
    ) {
        this.#request = request;
        this.#requireAuthToken = requireToken;
        this.#httpClient = this.#getHttpClient(clientType);
    }

    /**
     * Selects the appropriate HTTP client based on the client type.
     * @private
     * @param {HttpClientType} clientType - The type of HTTP client to use.
     * @returns The HTTP client instance to use for requests.
     */
    #getHttpClient(clientType: HttpClientType): HttpClient {
        switch (clientType) {
            case HttpClientType.AI:
                return aiHttpClient;
            case HttpClientType.SMS:
                return smsHttpClient;
            default:
                return smsHttpClient; // Assuming default httpClient is imported and available
        }
    }

    /**
     * Initializes the ApiRequest instance.
     * This is the recommended way to create an ApiRequest instance.
     *
     * @param {Request} request - The request object representing the HTTP request made.
     * @param {TokenRequirement} requireToken - Determines whether an authentication token is required.
     *                                         Use TokenRequirement.REQUIRED (default) for authenticated requests
     *                                         or TokenRequirement.NOT_REQUIRED for public endpoints.
     * @param clientType - Determines the httpClient to be used for API requests
     *                     Use HttpClientType.SMS for all authentication, and bulk sms api requests
     *                     Use HttpClientType.AI for all AI chatbot API requests
     *
     * @returns {Promise<ApiRequest>} - An instance of ApiRequest with the token stored if required.
     *
     * @example
     * // Create an instance requiring authentication
     * const apiRequest = await ApiRequest.init(request);
     *
     * @example
     * // Create an instance for public endpoints (no auth required)
     * const apiRequest = await ApiRequest.init(request, TokenRequirement.NOT_REQUIRED);
     */
    static async init(
        request: Request,
        clientType = HttpClientType.SMS,
        requireToken = TokenRequirement.REQUIRED
    ): Promise<ApiRequest> {
        const apiRequest = new ApiRequest(request, clientType, requireToken);
        await apiRequest.#insureTokenStored();
        return apiRequest;
    }

    /**
     * Makes a GET request with the provided URL and validation schema.
     * This method fetches data from the specified endpoint and validates the response.
     *
     * @template TData - The type of the data expected in the response.
     * @param {string} url - The endpoint URL.
     * @param {ZodSchema} validationSchema - The schema used to validate the response data.
     * @param {ParsedSearchParams} [urlSearchParams] - Optional URL search parameters.
     * @returns {Promise<TData>} - The data returned from the endpoint, validated against the schema.
     * @throws {Error} - Throws an error if the request fails or validation fails.
     *
     * @example
     * // Fetch a list of users
     * const users = await apiRequest.get('/api/users', userListSchema);
     *
     * @example
     * // Fetch users with search parameters
     * const filteredUsers = await apiRequest.get('/api/users', userListSchema, { role: 'admin' });
     */
    async get<TData>(
        url: string,
        validationSchema: ZodSchema,
        urlSearchParams?: ParsedSearchParams
    ): Promise<TData> {
        const params = serializeQueryParams({
            ...urlSearchParams,
        });

        return this.#makeGetRequest<TData>(url, validationSchema, params);
    }

    /**
     * Makes an HTTP POST request to the specified URL with the provided options.
     * This method automatically extracts form data from the request and sends it to the endpoint.
     *
     * @template TData - The type of the data being sent in the request.
     * @template TResponse - The type of the data expected in the response.
     * @param {string} url - The URL to which the POST request should be sent.
     * @param {PostOptions<TData>} [options] - Optional configuration including:
     *   - transformerFunc: Function to transform form data before sending
     *   - successMessage: Message to display on success
     *   - onSuccessRedirectUrl: URL to redirect to on success
     *   - onErrorRedirectUrl: URL to redirect to on error
     *   - responseValidationSchema: Schema to validate the response
     * @return {Promise<TResponse>} A promise that resolves to the response of the POST request.
     *
     * @example
     * // Basic POST request
     * const response = await apiRequest.post('/api/users');
     *
     * @example
     * // POST request with options
     * const response = await apiRequest.post('/api/users', {
     *   transformerFunc: (data) => ({ ...data, timestamp: Date.now() }),
     *   successMessage: 'User created successfully',
     *   onSuccessRedirectUrl: '/users',
     *   responseValidationSchema: userSchema
     * });
     */
    async post<TData extends object, TResponse = unknown>(
        url: string,
        options?: PostOptions<TData>
    ): Promise<TResponse> {
        return this.#makePostOrPutRequest<TData, TResponse>(
            "post",
            url,
            options ?? {}
        );
    }

    /**
     * Sends a PUT request to the specified URL with the provided options.
     * This method is typically used to update an existing resource.
     *
     * @template TData - The type of the data being sent in the request.
     * @template TResponse - The type of the data expected in the response.
     * @param {string} url - The URL to which the PUT request will be sent.
     * @param {PostOptions<TData>} options - The configuration object containing:
     *   - transformerFunc: Function to transform form data before sending
     *   - successMessage: Message to display on success
     *   - onSuccessRedirectUrl: URL to redirect to on success
     *   - onErrorRedirectUrl: URL to redirect to on error
     *   - responseValidationSchema: Schema to validate the response
     * @return {Promise<TResponse>} A promise that resolves with the response of the PUT request.
     *
     * @example
     * // Update a user
     * const response = await apiRequest.put('/api/users/123', {
     *   successMessage: 'User updated successfully',
     *   onSuccessRedirectUrl: '/users'
     * });
     */
    async put<TData extends object, TResponse = unknown>(
        url: string,
        options: PostOptions<TData>
    ): Promise<TResponse> {
        return this.#makePostOrPutRequest("put", url, options);
    }

    /**
     * Sends a PATCH request to the specified URL with the provided options.
     * This method is typically used for partial updates to an existing resource.
     *
     * @template TData - The type of the data being sent in the request.
     * @template TResponse - The type of the data expected in the response.
     * @param {string} url - The URL to which the PATCH request will be sent.
     * @param {PostOptions<TData>} options - The configuration object containing:
     *   - transformerFunc: Function to transform form data before sending
     *   - successMessage: Message to display on success
     *   - onSuccessRedirectUrl: URL to redirect to on success
     *   - onErrorRedirectUrl: URL to redirect to on error
     *   - responseValidationSchema: Schema to validate the response
     * @return {Promise<TResponse>} A promise that resolves with the response of the PATCH request.
     *
     * @example
     * // Partially update a user
     * const response = await apiRequest.patch('/api/users/123', {
     *   successMessage: 'User status updated',
     *   onSuccessRedirectUrl: '/users'
     * });
     */
    async patch<TData extends object, TResponse = unknown>(
        url: string,
        options: PostOptions<TData>
    ): Promise<TResponse> {
        return this.#makePostOrPutRequest("patch", url, options);
    }

    /**
     * Sends a DELETE request to the specified URL with the provided options.
     * This method is used to delete a resource and will redirect on success or error.
     *
     * @param {string} url - The URL to which the DELETE request will be sent.
     * @param {Required<Omit<PostOptions, "transformerFunc" | "responseValidationSchema">>} options - The configuration object containing:
     *   - successMessage: Required message to display on success
     *   - onSuccessRedirectUrl: Required URL to redirect to on success
     *   - onErrorRedirectUrl: Required URL to redirect to on error
     * @return {Promise<Response>} A promise that resolves with a redirect response.
     *
     * @example
     * // Delete a user and redirect
     * const response = await apiRequest.remove('/api/users/123', {
     *   successMessage: 'User deleted successfully',
     *   onSuccessRedirectUrl: '/users',
     *   onErrorRedirectUrl: '/users/error'
     * });
     */
    async remove(
        url: string,
        options: Required<
            Omit<
                PostOptions,
                "transformerFunc" | "responseValidationSchema" | "isFormData"
            >
        >
    ) {
        const { onSuccessRedirectUrl, successMessage } = options;
        const [error] = await this.#httpClient.delete<unknown, ErrorType>(url, {
            token: this.#token,
        });

        if (error) return actionError(error);

        return redirectWithSuccess(onSuccessRedirectUrl, successMessage);
    }

    /**
     * Generates a list of mock data and validates it against a given schema.
     * This method is useful for development and testing when actual API endpoints
     * are not available or when working offline.
     *
     * @template TData - The type of the data in the mock list.
     * @template MockData - The type of the data generated by the generator function.
     * @param {GeneratorFunc<MockData>} generator - The generator function to create mock data entries.
     * @param {ZodSchema} validationSchema - The schema used to validate the mock data.
     * @returns {Promise<GenerateMockData<TData>>} - A promise that resolves to the generated and validated mock data.
     * @throws {Error} - Throws an error if validation fails.
     *
     * @example
     * // Generate a list of mock users
     * const userGenerator = () => ({ id: Math.random(), name: 'User' });
     * const mockUsers = await apiRequest.mockList(userGenerator, userListSchema);
     */
    async mockList<TData, MockData = unknown>(
        generator: GeneratorFunc<MockData>,
        validationSchema: ZodSchema
    ): Promise<GenerateMockData<TData>> {
        await fakeNetwork(1000);
        const mockedData = mockApiData<MockData>(generator);

        return validateApiResponse<GenerateMockData<TData>>(
            mockedData,
            validationSchema
        );
    }

    /**
     * Validates mock data against a given schema.
     * This method is useful for testing and development when you need to validate
     * a single mock object rather than a list.
     *
     * @template TData - The type of the data to be validated.
     * @param {TData} data - The mock data to be validated.
     * @param {ZodSchema} validationSchema - The schema used to validate the mock data.
     * @returns {Promise<TData>} - A promise that resolves to the validated mock data.
     * @throws {Error} - Throws an error if validation fails.
     *
     * @example
     * // Validate a mock user object
     * const mockUser = { id: 123, name: 'John Doe', role: 'admin' };
     * const validatedUser = await apiRequest.mockDetails(mockUser, userSchema);
     */
    async mockDetails<TData = unknown>(
        data: TData,
        validationSchema: ZodSchema
    ): Promise<TData> {
        await fakeNetwork(3000);
        return validateApiResponse<TData>(data, validationSchema);
    }

    /**
     * Private helper method that handles POST, PUT, and PATCH requests.
     * This method extracts form data from the request, applies any transformations,
     * sends the request to the server, and handles the response including redirects and validation.
     *
     * @template TData - The type of the data being sent in the request.
     * @template TResponse - The type of the data expected in the response.
     * @param {("post"|"put"|"patch")} method - The HTTP method to use.
     * @param {string} url - The URL to send the request to.
     * @param {PostOptions<TData>} options - Configuration options for the request.
     * @returns {Promise<TResponse>} - A promise that resolves with the response.
     * @private
     */
    async #makePostOrPutRequest<TData extends object, TResponse>(
        method: "post" | "put" | "patch",
        url: string,
        options: PostOptions<TData>
    ): Promise<TResponse> {
        const {
            transformerFunc,
            successMessage,
            onSuccessRedirectUrl,
            onErrorRedirectUrl,
            responseValidationSchema,
            isFormData,
        } = options;

        const formData = isFormData
            ? await this.#request.formData()
            : await parseRequestData<TData>(this.#request);

        const transformedFormData = () => {
            if (!isFormData && transformerFunc) {
                return transformerFunc(formData as TData);
            }
            return formData;
        };

        const [error, response] =
            method === "post"
                ? await this.#httpClient.post<TResponse>(
                      url,
                      transformedFormData(),
                      {
                          token: this.#token,
                      }
                  )
                : method === "patch"
                  ? await this.#httpClient.patch<TResponse>(
                        url,
                        transformedFormData(),
                        {
                            token: this.#token,
                        }
                    )
                  : await this.#httpClient.put<TResponse>(
                        url,
                        transformedFormData(),
                        {
                            token: this.#token,
                        }
                    );

        if (error) {
            if (onErrorRedirectUrl) {
                return (await redirectWithError(
                    onErrorRedirectUrl,
                    error.message
                )) as TResponse;
            }
            return (await actionError(error, error)) as TResponse;
        }

        if (onSuccessRedirectUrl && successMessage) {
            return (await redirectWithSuccess(
                onSuccessRedirectUrl,
                successMessage
            )) as TResponse;
        }

        if (responseValidationSchema) {
            return validateApiResponse<TResponse>(
                response,
                responseValidationSchema
            ) as TResponse;
        }

        return response as TResponse;
    }

    /**
     * Ensures that the authentication token is retrieved and stored if required.
     * This method is called during initialization to prepare the instance for making
     * authenticated API requests. It only retrieves a token if the instance was
     * configured to require authentication.
     *
     * @private
     * @returns {Promise<void>} - A promise that resolves when the token has been stored.
     * @throws {Error} - May throw an error if token retrieval fails and authentication is required.
     */
    async #insureTokenStored(): Promise<void> {
        if (this.#requireAuthToken) {
            this.#token = await auth.requireToken(this.#request);
        }
    }

    /**
     * Private helper method that handles GET requests.
     * This method sends a GET request to the specified URL with the provided search parameters,
     * handles any errors that occur, and validates the response data against the provided schema.
     *
     * @template TData - The type of the data expected in the response.
     * @private
     * @param {string} url - The endpoint URL to send the request to.
     * @param {ZodSchema} validationSchema - The schema used to validate the response data.
     * @param {string} [urlSearchParams] - Optional URL search parameters as a serialized string.
     * @returns {Promise<TData>} - A promise that resolves to the validated response data.
     * @throws {Error} - Throws an error if the request fails or validation fails.
     */
    async #makeGetRequest<TData>(
        url: string,
        validationSchema: ZodSchema,
        urlSearchParams?: string
    ): Promise<TData> {
        const [error, data] = await this.#httpClient.get(
            `${url}?${urlSearchParams}`,
            {
                token: this.#token,
            }
        );

        if (error) throwError(error);

        return validateApiResponse<TData>(data, validationSchema);
    }
}
