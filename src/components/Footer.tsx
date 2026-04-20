export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          Built with{' '}
          <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:underline">
            Next.js
          </a>{' '}
          &amp;{' '}
          <a href="https://www.builder.io" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:underline">
            Builder.io
          </a>
        </p>
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} builder.dev — learning project</p>
      </div>
    </footer>
  );
}
