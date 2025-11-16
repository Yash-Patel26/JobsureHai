export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-blue-50/20 to-white">
      <main className="flex-1">{children}</main>
    </div>
  )
}

