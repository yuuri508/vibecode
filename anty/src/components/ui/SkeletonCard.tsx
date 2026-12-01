export function SkeletonCard() {
  return (
    <div className="border border-[#E5E2DC] bg-[#F7F6F2] p-4 animate-pulse">
      <div className="aspect-square w-full bg-[#EFECE6] mb-4" />
      <div className="h-3 w-20 bg-[#E5E2DC] mb-2" />
      <div className="h-5 w-3/4 bg-[#E5E2DC] mb-3" />
      <div className="h-3 w-24 bg-[#E5E2DC] mb-4" />
      <div className="flex items-center justify-between pt-3 border-t border-[#E5E2DC]">
        <div className="h-4 w-28 bg-[#E5E2DC]" />
        <div className="h-9 w-24 bg-[#E5E2DC]" />
      </div>
    </div>
  );
}
