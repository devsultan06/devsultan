export const BaseTemplateLayout = ({
  children,
  banner,
}: {
  children: React.ReactNode;
  banner?: React.ReactNode;
}) => {
  return (
    <div className="min-h-screen font-bricolage bg-zinc-900 text-zinc-100 pb-8">
      {banner}
      <div className="px-4 md:px-32 lg:px-64">{children}</div>
    </div>
  );
};
