import "@/styles/react.css";
import { DocsPage, docsMetadata, docsStaticParams, type DocsPageProps } from "@/components/docs-page";
import { nativeMdxComponents } from "@/components/mdx-native";

export const generateStaticParams = () => docsStaticParams("react-native");
export const generateMetadata = (props: DocsPageProps) => docsMetadata("react-native", props);

export default function NativeDocsPage(props: DocsPageProps) {
  return <DocsPage framework="react-native" components={nativeMdxComponents} {...props} />;
}
