export default function Spinner({ fullscreen = false }) {
  const spinner = (
    <div className="flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-iron-600 border-t-acid rounded-full animate-spin" />
    </div>
  )

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-iron-950 flex items-center justify-center z-50">
        {spinner}
      </div>
    )
  }

  return spinner
}
