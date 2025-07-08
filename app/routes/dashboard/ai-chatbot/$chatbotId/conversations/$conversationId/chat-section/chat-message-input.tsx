// //import type { ActionFunctionArgs } from "react-router";
// //import { ApiRequest } from "~/utils/api-request/api-request.server";
// import Avatar from "~/components/avatar";
// import Card from "~/components/card";
// import LinkButton from "~/components/buttons/link-button";
// import { SendMessageIcon } from "~/components/icons";
//
// // export const action = async ({ request }: ActionFunctionArgs) => {
// //   const apiRequest = await ApiRequest.init(request);
// //   return await apiRequest.post("/message", {
// //     isFormData: true,
// //     onErrorRedirectUrl: "/dashboard/ai-chatbot/new",
// //     onSuccessRedirectUrl: "/dashboard/ai-chatbot",
// //     successMessage: "Successfully started training",
// //   });
// // };
//
// const ChatMessageInput = () => {
//   return (
//     <Card className={"relative h-36 w-full bg-white p-4"}>
//       <div className={"flex items-start gap-2"}>
//         <Avatar name={"John Doe"} />
//       </div>
//       <LinkButton
//         rightIcon={<SendMessageIcon />}
//         intent={"secondary"}
//         className={
//           "absolute right-2 bottom-2 rounded-lg text-sm text-white"
//         }
//       >
//         Send
//       </LinkButton>
//     </Card>
//   );
// };
//
// export default ChatMessageInput;
