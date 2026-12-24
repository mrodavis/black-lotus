import MenteeView from "@/components/mentoring/MenteeView";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <MenteeView id={(await params).id} />;
}
