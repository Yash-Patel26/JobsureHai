import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { StatusBadge } from '@/components/status-badge'
import { Application } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { Briefcase, Calendar } from 'lucide-react'

interface ApplicationCardProps {
  application: Application
}

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <Card className="bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/20 border-blue-200/50 shadow-md shadow-blue-100/30">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-1">
              {application.job?.title || 'Job Title'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {application.job?.company?.name || 'Company'}
            </p>
          </div>
          <StatusBadge status={application.status} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <span className="capitalize">{application.job?.employment_type}</span>
            <span className="mx-1">•</span>
            <span className="capitalize">{application.job?.job_type}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Applied on {formatDate(application.applied_at)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

