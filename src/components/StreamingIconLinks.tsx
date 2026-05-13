import PlatformStreamButtons from './PlatformStreamButtons'

export default function StreamingIconLinks({
  className = '',
}: {
  className?: string
  iconButtonClassName?: string
}) {
  return <PlatformStreamButtons className={className} layout="horizontal" size="hero" />
}
