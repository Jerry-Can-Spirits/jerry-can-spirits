import Link from 'next/link'

export default function PrivacyNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-parchment-500 text-xs leading-relaxed ${className}`}>
      How we handle the details you send is set out in our{' '}
      <Link href="/privacy-policy/" className="underline hover:text-parchment-300 transition-colors">
        Privacy Policy
      </Link>
      .
    </p>
  )
}
