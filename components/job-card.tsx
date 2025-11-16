import Link from 'next/link'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Job } from '@/lib/types'
import { formatCurrency, formatRelativeTime } from '@/lib/utils'
import { MapPin, Briefcase, DollarSign, Clock } from 'lucide-react'

interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  const companyName = job.company?.name || 'Company'
  const companyLogo = job.company?.logo

  return (
    <Link href={`/jobs/${job.id}`}>
      <Card className="h-full transition-all hover:shadow-blue-lg hover:scale-[1.02] cursor-pointer bg-gradient-to-br from-white via-blue-50/40 to-blue-100/20 border-blue-200/50 group">
        <CardHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-12 w-12 ring-2 ring-blue-100 group-hover:ring-blue-300 transition-all">
              <AvatarImage src={companyLogo} alt={companyName} />
              <AvatarFallback className="bg-blue-100 text-blue-700">{companyName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1 text-blue-900 group-hover:text-blue-700 transition-colors">{job.title}</h3>
              <p className="text-sm text-muted-foreground">{companyName}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {job.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {job.skills.slice(0, 4).map((skill) => (
              <Badge key={skill} variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200">
                {skill}
              </Badge>
            ))}
            {job.skills.length > 4 && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200">+{job.skills.length - 4}</Badge>
            )}
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-blue-600" />
              <span className="capitalize">{job.job_type}</span>
            </div>
            {job.salary_min && job.salary_max && (
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-blue-600" />
                <span>
                  {formatCurrency(job.salary_min)} - {formatCurrency(job.salary_max)}
                </span>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-xs text-muted-foreground border-t border-blue-100/50 pt-4">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3 text-blue-500" />
            <span>{formatRelativeTime(job.created_at)}</span>
          </div>
          {job.views !== undefined && (
            <span className="text-blue-600">{job.views} views</span>
          )}
        </CardFooter>
      </Card>
    </Link>
  )
}

