import { useEffect, useState } from "react";
import { useParams, useLocation } from "wouter";
import { NotionPage } from "@/components/NotionPage";
import { usePages } from "@/lib/pagesStore";

export default function DynamicPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { getPage, updatePageTitle, updatePageBlocks } = usePages();
  const [page, setPage] = useState(getPage(params.id));

  useEffect(() => {
    const foundPage = getPage(params.id);
    if (!foundPage) {
      setLocation("/");
      return;
    }
    setPage(foundPage);
  }, [params.id, getPage, setLocation]);

  if (!page) {
    return null;
  }

  return (
    <NotionPage
      title={page.title}
      blocks={page.blocks}
      onTitleChange={(title) => {
        updatePageTitle(page.id, title);
        setPage({ ...page, title });
      }}
      onBlocksChange={(blocks) => {
        updatePageBlocks(page.id, blocks);
        setPage({ ...page, blocks });
      }}
    />
  );
}
