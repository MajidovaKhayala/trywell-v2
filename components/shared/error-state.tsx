export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-[28px] border border-rose-100 bg-rose-50 p-6 text-sm text-rose-700">
      {message}
    </div>
  );
}
