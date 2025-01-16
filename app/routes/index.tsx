import { Welcome } from "~/welcome/welcome";

export function meta() {
  return [
    { title: "Remix stater Pack" },
    { name: "description", content: "This is a Remix starter pack" },
  ];
}

export default function Index() {
  return <Welcome />;
}
