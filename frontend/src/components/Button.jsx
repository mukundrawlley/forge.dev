export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  ...props
}) {
  const variants = {
    primary:
      'border-white/20 bg-white text-black hover:-translate-y-0.5 hover:scale-[1.02] hover:border-white/30 hover:shadow-[0_0_30px_-14px_rgba(255,255,255,0.85)]',
    secondary:
      'border-white/20 bg-white/5 text-white hover:-translate-y-0.5 hover:scale-[1.02] hover:border-white/30 hover:bg-white/10 hover:shadow-[0_14px_40px_-24px_rgba(255,255,255,0.18)]',
  }

  const classes = `inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-sm font-medium backdrop-blur-xl transition duration-300 ${variants[variant]} ${className}`

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
