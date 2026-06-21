export default function LoadingButton({ loading, children, ...rest }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
      {...rest}
    >
      {loading ? 'Calculating…' : children}
    </button>
  )
}
