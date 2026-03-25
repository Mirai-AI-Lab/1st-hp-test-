export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-6 px-5">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-[11px] tracking-[0.08em] opacity-50">
          &copy; {new Date().getFullYear()} 有限会社サトウ建装. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  )
}
