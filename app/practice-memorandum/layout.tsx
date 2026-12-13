import Nav from "@/components/Nav";

export default function PracticeMemorandumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#141619]">
      <Nav />
      <main className="pt-16">{children}</main>
    </div>
  );
}
