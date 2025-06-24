import { GeneralFallbackUI } from "~/components/general-fallback-ui";
import { SearchingIcon } from "~/components/icons";

const NotFoundPage = () => {
    return (
        <section className="flex h-full flex-col justify-center">
            <GeneralFallbackUI
                ctaLabel={"Go back!"}
                ctaLink={"/dashboard"}
                description={`Sorry, we couldn’t find the page you’re looking for`}
                illustration={<SearchingIcon className="size-16" />}
                title={"Page not found"}
            />
        </section>
    );
};

export default NotFoundPage;
