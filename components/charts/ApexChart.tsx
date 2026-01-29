"use client"

import dynamic from "next/dynamic"
import type {
  ApexAxisChartSeries,
  ApexChartType,
  ApexNonAxisChartSeries,
  ApexOptions,
} from "apexcharts"

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
})

type ApexChartSeries = ApexAxisChartSeries | ApexNonAxisChartSeries

type ApexChartProps = {
  type: ApexChartType
  options: ApexOptions
  series: ApexChartSeries
  height?: number
  className?: string
}

export default function ApexChart({
  type,
  options,
  series,
  height = 280,
  className,
}: ApexChartProps) {
  return (
    <div className={className}>
      <ReactApexChart type={type} options={options} series={series} height={height} />
    </div>
  )
}
