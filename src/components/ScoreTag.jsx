import React from 'react'
import { Flame, Sun, Snowflake } from 'lucide-react'

export default function ScoreTag({ score, size = 'sm' }) {
  const getConfig = () => {
    switch (score) {
      case 'hot':
        return {
          icon: Flame,
          emoji: '🔥',
          className: 'bg-hot text-white',
          label: 'Hot'
        }
      case 'warm':
        return {
          icon: Sun,
          emoji: '🟡',
          className: 'bg-warm text-gray-900',
          label: 'Warm'
        }
      case 'cold':
        return {
          icon: Snowflake,
          emoji: '❄️',
          className: 'bg-cold text-white',
          label: 'Cold'
        }
      default:
        return {
          icon: null,
          emoji: '⭕',
          className: 'bg-border text-text-muted',
          label: 'Unknown'
        }
    }
  }

  const config = getConfig()
  const Icon = config.icon
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  }

  return (
    <span className={`inline-flex items-center space-x-1 rounded-full font-medium ${config.className} ${sizeClasses[size]}`}>
      <span>{config.emoji}</span>
      <span>{config.label}</span>
    </span>
  )
}