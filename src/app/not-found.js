export default function NotFound() {
  return (
    <div className="flex h-screen items-center justify-center flex-col">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-lg">This page could not be found.</p>
      <a href="/" className="mt-4 text-blue-500 underline">
        Go Home
      </a>
    </div>
  )
}
