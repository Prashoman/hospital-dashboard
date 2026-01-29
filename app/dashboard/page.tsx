import Link from "next/link"
import {
  Activity,
  CalendarDays,
  ClipboardList,
  HeartPulse,
  Stethoscope,
  Users,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { ApexOptions } from "apexcharts"
import ApexChart from "@/components/charts/ApexChart"

type Status = "Admitted" | "Discharged" | "Under Observation" | "Critical"

const statusVariant: Record<
  Status,
  "success" | "secondary" | "warning" | "danger"
> = {
  Admitted: "success",
  Discharged: "secondary",
  "Under Observation": "warning",
  Critical: "danger",
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value)
}

function StatCard({
  title,
  value,
  helper,
  icon: Icon,
}: {
  title: string
  value: string
  helper: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardDescription className="text-xs">{title}</CardDescription>
          <CardTitle className="text-2xl tracking-tight">{value}</CardTitle>
        </div>
        <div className="rounded-lg border bg-background/50 p-2">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">{helper}</p>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const stats = {
    totalPatients: 1284,
    admittedToday: 34,
    dischargesToday: 19,
    upcomingAppointments: 42,
  }

  const patientHistory: Array<{
    name: string
    mrn: string
    department: string
    doctor: string
    lastVisit: string
    status: Status
  }> = [
    {
      name: "Ayesha Rahman",
      mrn: "MRN-10483",
      department: "Cardiology",
      doctor: "Dr. Patel",
      lastVisit: "Today, 10:40 AM",
      status: "Admitted",
    },
    {
      name: "Imran Hossain",
      mrn: "MRN-20917",
      department: "Orthopedics",
      doctor: "Dr. Nguyen",
      lastVisit: "Yesterday, 6:05 PM",
      status: "Under Observation",
    },
    {
      name: "Sara Ahmed",
      mrn: "MRN-33102",
      department: "General Medicine",
      doctor: "Dr. Kim",
      lastVisit: "Yesterday, 2:15 PM",
      status: "Discharged",
    },
    {
      name: "John Mathew",
      mrn: "MRN-88410",
      department: "ICU",
      doctor: "Dr. Silva",
      lastVisit: "Today, 8:05 AM",
      status: "Critical",
    },
    {
      name: "Nusrat Jahan",
      mrn: "MRN-51077",
      department: "Pediatrics",
      doctor: "Dr. Roy",
      lastVisit: "2 days ago, 11:30 AM",
      status: "Admitted",
    },
  ]

  const activityFeed = [
    {
      title: "Lab results uploaded",
      detail: "CBC & Metabolic panel for MRN-10483",
      time: "12m ago",
      icon: ClipboardList,
    },
    {
      title: "New appointment created",
      detail: "Cardiology follow-up (Tomorrow 09:30)",
      time: "38m ago",
      icon: CalendarDays,
    },
    {
      title: "Vitals updated",
      detail: "Ward 3B • BP/HR/SpO₂ refreshed",
      time: "1h ago",
      icon: Activity,
    },
  ]

  type ApexChartSeries = NonNullable<ApexOptions["series"]>

  const admissionsTrend: {
    series: ApexChartSeries
    options: ApexOptions
  } = {
    series: [
      {
        name: "Admissions",
        data: [22, 30, 26, 34, 38, 42, 36],
      },
      {
        name: "Discharges",
        data: [16, 20, 18, 24, 28, 26, 22],
      },
    ],
    options: {
      chart: {
        type: "area",
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      stroke: { curve: "smooth", width: 3 },
      dataLabels: { enabled: false },
      grid: { strokeDashArray: 4, borderColor: "hsl(var(--border))" },
      colors: ["#0ea5e9", "#10b981"],
      xaxis: {
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        labels: { style: { colors: "hsl(var(--muted-foreground))" } },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        labels: { style: { colors: "hsl(var(--muted-foreground))" } },
      },
      legend: {
        labels: { colors: "hsl(var(--muted-foreground))" },
        position: "top",
        horizontalAlign: "right",
      },
      fill: { type: "gradient", gradient: { opacityFrom: 0.35, opacityTo: 0.05 } },
      tooltip: { theme: "dark" },
    },
  }

  const departmentLoad: {
    series: ApexChartSeries
    options: ApexOptions
  } = {
    series: [38, 24, 16, 12, 10],
    options: {
      chart: { type: "donut" },
      labels: ["Cardiology", "General", "Orthopedics", "Pediatrics", "ICU"],
      colors: ["#6366f1", "#22c55e", "#f59e0b", "#ec4899", "#ef4444"],
      legend: {
        position: "bottom",
        labels: { colors: "hsl(var(--muted-foreground))" },
      },
      dataLabels: { style: { colors: ["#fff"] } },
      stroke: { colors: ["hsl(var(--background))"] },
      tooltip: { theme: "dark" },
    },
  }

  const occupancyRate: {
    series: ApexChartSeries
    options: ApexOptions
  } = {
    series: [
      {
        name: "Beds Occupied",
        data: [72, 74, 70, 76, 78, 80, 77],
      },
    ],
    options: {
      chart: { type: "bar", toolbar: { show: false } },
      plotOptions: { bar: { borderRadius: 6, columnWidth: "50%" } },
      dataLabels: { enabled: false },
      colors: ["#0f766e"],
      xaxis: {
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        labels: { style: { colors: "hsl(var(--muted-foreground))" } },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        labels: { style: { colors: "hsl(var(--muted-foreground))" } },
      },
      grid: { strokeDashArray: 4, borderColor: "hsl(var(--border))" },
      tooltip: { theme: "dark" },
    },
  }

  return (
    <div className="flex-1 bg-muted/30 p-6 md:p-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Summary of patients, appointments, and recent history.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" asChild>
              <Link href="/dashboard/patients/new">Add Patient</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/patients">View Patients</Link>
            </Button>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Patients"
            value={formatNumber(stats.totalPatients)}
            helper="All-time registered patients"
            icon={Users}
          />
          <StatCard
            title="Admitted Today"
            value={formatNumber(stats.admittedToday)}
            helper="New admissions in last 24h"
            icon={HeartPulse}
          />
          <StatCard
            title="Discharges Today"
            value={formatNumber(stats.dischargesToday)}
            helper="Patients discharged today"
            icon={Stethoscope}
          />
          <StatCard
            title="Appointments"
            value={formatNumber(stats.upcomingAppointments)}
            helper="Upcoming appointments (next 7 days)"
            icon={CalendarDays}
          />
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Weekly Flow</CardTitle>
              <CardDescription>
                Admissions vs discharges trend for the last 7 days.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ApexChart
                type="area"
                options={admissionsTrend.options}
                series={admissionsTrend.series}
                height={300}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Department Load</CardTitle>
              <CardDescription>Current active patient share.</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ApexChart
                type="donut"
                options={departmentLoad.options}
                series={departmentLoad.series}
                height={300}
              />
            </CardContent>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle>Bed Occupancy</CardTitle>
              <CardDescription>Average bed utilization by day.</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ApexChart
                type="bar"
                options={occupancyRate.options}
                series={occupancyRate.series}
                height={280}
              />
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Patient History</CardTitle>
              <CardDescription>
                Latest visits & admissions across departments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>MRN</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Department
                    </TableHead>
                    <TableHead className="hidden lg:table-cell">
                      Doctor
                    </TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Last Visit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patientHistory.map((row) => (
                    <TableRow key={row.mrn}>
                      <TableCell className="font-medium">{row.name}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.mrn}
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        {row.department}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-muted-foreground">
                        {row.doctor}
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[row.status]}>
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {row.lastVisit}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Quick system updates & actions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activityFeed.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="mt-0.5 rounded-lg border bg-background/60 p-2">
                    <item.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-sm font-medium">{item.title}</p>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {item.time}
                      </span>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/reports">Open Reports</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
