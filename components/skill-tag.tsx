'use client'

import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SkillTagProps {
  skill: string
  onRemove?: () => void
  variant?: 'default' | 'secondary' | 'outline'
  className?: string
}

export function SkillTag({ skill, onRemove, variant = 'secondary', className }: SkillTagProps) {
  return (
    <Badge variant={variant} className={cn('gap-1', className)}>
      {skill}
      {onRemove && (
        <Button
          variant="ghost"
          size="icon"
          className="h-4 w-4 p-0 hover:bg-transparent"
          onClick={onRemove}
        >
          <X className="h-3 w-3" />
        </Button>
      )}
    </Badge>
  )
}

