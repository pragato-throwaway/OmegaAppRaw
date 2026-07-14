export function Footer() {
  return (
    <footer className="border-t border-neutral-800 py-8 text-center text-sm text-neutral-500">
      <p>&copy; {new Date().getFullYear()} {process.env.NEXT_PUBLIC_SITE_NAME ?? "My Newsletter"}</p>
    </footer>
  );
}
