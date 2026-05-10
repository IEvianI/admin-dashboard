interface AvatarProps {
  src: string
  name: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = { sm: 'w-7 h-7', md: 'w-9 h-9', lg: 'w-12 h-12' }

export function Avatar({ src, name, size = 'md' }: AvatarProps) {
  return (
    <img
      src={src}
      alt={name}
      title={name}
      className={`${sizes[size]} rounded-full bg-gray-100 dark:bg-gray-800 ring-2 ring-white dark:ring-gray-900 object-cover flex-shrink-0`}
    />
  )
}
