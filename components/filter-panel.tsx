'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { JobFilters } from '@/lib/types'
import { EXPERIENCE_LEVELS, JOB_TYPES } from '@/lib/constants'

interface FilterPanelProps {
  filters: JobFilters
  onFiltersChange: (filters: JobFilters) => void
}

export function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const updateFilter = (key: keyof JobFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const toggleArrayFilter = (key: 'skills' | 'experience_level' | 'location' | 'job_type' | 'company', value: string) => {
    const current = filters[key] || []
    const newValue = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    updateFilter(key, newValue)
  }

  return (
    <Card className="border-blue-200/50 sticky top-20">
      <CardHeader>
        <CardTitle className="text-blue-900">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label className="mb-2 block">Experience Level</Label>
          <div className="space-y-2">
            {EXPERIENCE_LEVELS.map((level) => (
              <div key={level} className="flex items-center space-x-2">
                <Checkbox
                  id={`exp-${level}`}
                  checked={(filters.experience_level || []).includes(level)}
                  onCheckedChange={() => toggleArrayFilter('experience_level', level)}
                />
                <label
                  htmlFor={`exp-${level}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 capitalize cursor-pointer"
                >
                  {level}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <Label className="mb-2 block">Job Type</Label>
          <div className="space-y-2">
            {JOB_TYPES.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type}`}
                  checked={(filters.job_type || []).includes(type)}
                  onCheckedChange={() => toggleArrayFilter('job_type', type)}
                />
                <label
                  htmlFor={`type-${type}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 capitalize cursor-pointer"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <Label htmlFor="salary-min">Min Salary ($)</Label>
          <Input
            id="salary-min"
            type="number"
            placeholder="0"
            value={filters.salary_min || ''}
            onChange={(e) => updateFilter('salary_min', e.target.value ? parseInt(e.target.value) : undefined)}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="salary-max">Max Salary ($)</Label>
          <Input
            id="salary-max"
            type="number"
            placeholder="500000"
            value={filters.salary_max || ''}
            onChange={(e) => updateFilter('salary_max', e.target.value ? parseInt(e.target.value) : undefined)}
            className="mt-2"
          />
        </div>
      </CardContent>
    </Card>
  )
}

