import React, { useState, useEffect, useMemo } from 'react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'
import { Search } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import FileUploadRadialChart from '../components/charts/FileUploadRadialChart'
import IncidentByChannelChart from '../components/charts/IncidentByChannelChart'
import OrganisationIncident from '../components/charts/OrganisationIncident'
import IncidentByFileType from '../components/charts/IncidentByFileType'
import ClipboardIncident from '../components/charts/ClipboardIncident'
import MailIncidentChart from '../components/charts/MailIncidentChart'
import PrinterIncidentChart from '../components/charts/PrinterIncidentChart'
import LatestIncidents from '../components/charts/LatestIncidents'
import PreventedApplicationChart from '../components/charts/PreventedApplicationChart'
import { dashboardService } from '../services/dashboardService'


/* ── Shared Tooltip ──────────────────────────────────────────────── */
function ChartTip({ active, payload, label, isDark }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl px-3 py-2 text-[11px] shadow-xl border"
      style={{
        background: isDark ? '#1a1a2e' : '#ffffff',
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0',
      }}>
      {label && <p style={{ color: isDark ? '#888' : '#94a3b8' }} className="mb-1">{label}</p>}
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color || '#7094ff' }} className="flex gap-2">
          <span>{p.name || 'val'}:</span><strong>{p.value}</strong>
        </p>
      ))}
    </div>
  )
}

/* ── Dashboard Card ─────────────────────────────────────────────── */
function DCard({ children, className = '', padding = true }) {
  return (
    <div className={`
      rounded-xl border transition-all duration-200
      dark:bg-[#020617] dark:border-white/[0.08] dark:hover:border-white/[0.13]
      bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm
      ${padding ? 'p-4' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

/* ── Section Divider Label ───────────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-bold uppercase tracking-widest
                       dark:text-white/25 text-slate-400 flex-shrink-0">
        {children}
      </span>
      <div className="flex-1 h-px dark:bg-white/[0.06] bg-slate-200" />
    </div>
  )
}

/* ── Circular Progress (SVG) ─────────────────────────────────────── */
function CircleProgress({ pct = 20, color = '#7094ff', size = 60, stroke = 5, label, isDark }) {
  const r = (size / 2) - stroke
  const circ = 2 * Math.PI * r
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.07)' : '#f1f5f9'} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={color} strokeWidth={stroke}
          strokeDasharray={`${circ * pct / 100} ${circ * (1 - pct / 100)}`}
          strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[11px] font-bold dark:text-white text-slate-800">
          {label ?? `${pct}%`}
        </span>
      </div>
    </div>
  )
}

/* ── Section title ───────────────────────────────────────────────── */
function STitle({ children }) {
  return (
    <p className="text-[12px] font-semibold dark:text-white/80 text-slate-700 mb-3">
      {children}
    </p>
  )
}

/* ── Main Dashboard ──────────────────────────────────────────────── */
export default function Dashboard() {
  const { isDark } = useTheme()
  const axisStyle = { fill: isDark ? '#555' : '#94a3b8', fontSize: 9 }
  const gridColor = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)'
  const divider = isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9'
  const cardBorder = isDark ? 'rgba(255,255,255,0.07)' : '#e2e8f0'
  const [endpointStatus, setEndpointStatus] = useState(null);
  const endpointData = endpointStatus?.data;

  const [fileUploadSummary, setFileUploadSummary] = useState([]);
  const [printerData, setPrinterData] = useState([]);
  const [clipboardData, setClipboardData] = useState([]);
  const [fileTypeData, setFileTypeData] = useState([]);
  const [incidentByChannelData, setincidentByChannelData] = useState([]);
  const [emailIncidentData, setemailIncidentData] = useState([]);
  const [OrganizationIncident, setorganizationincidentData] = useState([]);
  const [LatestIncident, setLatestincidentData] = useState([]);
  const [preventedApplicationData, setPreventedApplicationData] = useState([]);


  const transformedFileTypes = useMemo(() => {

    const max = Math.max(...fileTypeData.map(x => x.count), 1);

    const colors = [
      "#3076e7",
      "#3076e7",
      "#3076e7",
      "#3076e7",
      "#3076e7",
      "#3076e7",
    ];

    return fileTypeData.map((item, index) => ({
      type: item.extension.toUpperCase(),
      pct: Math.round((item.count / max) * 100),
      color: colors[index % colors.length],
    }));

  }, [fileTypeData]);

  const [incidentSummary, setIncidentSummary] = useState([]);
  const incidents = incidentSummary.reduce((obj, item) => {
    obj[item.eventType] = item.count;
    return obj;
  }, {});

  const webIncident = incidents["WEB UPLOAD"] || 0;
  const networkIncident = incidents["NETWORK UPLOAD"] || 0;
  const peripheralIncident = (incidents["DVD BURN"] || 0) + (incidents["USB TRANSFER"] || 0);

  const fileUploadChartData = useMemo(() => {

    // Convert API response to an object
    const uploads = fileUploadSummary.reduce((obj, item) => {
      obj[item.eventType] = item.count;
      return obj;
    }, {});

    const ftp = uploads["FTP TRANSFER"] || 0;
    const network = uploads["NETWORK UPLOAD"] || 0;
    const web = uploads["WEB UPLOAD"] || 0;

    const max = Math.max(ftp, network, web, 1);
    const total = ftp + network + web || 1;

    return [
      {
        name: "FTP",
        value: Math.round((ftp / total) * 100),
        count: ftp,
        color: "#3819e9",
      },
      {
        name: "Network",
        value: Math.round((network / total) * 100),
        count: network,
        color: "#5c68ec",
      },
      {
        name: "Web Browser",
        value: Math.round((web / total) * 100),
        count: web,
        color: "#85a8ea",
      },
    ];


  }, [fileUploadSummary]);

  const transformedClipboardData = useMemo(() => {

    return clipboardData.map(item => ({

      x: item[0].split("-")[2],   // day only

      v: item[1]

    }));

  }, [clipboardData]);

  const mailIncident = incidents["MAIL"] || 0;
  const Tip = (props) => <ChartTip {...props} isDark={isDark} />
  const loadDashboard = async () => {

    const [endpoint, incidents, fileTypes, clipboard, fileUpload, printerdata, incidentbychannel, emailIncident, OrganizationIncident, LatestIncident, PreventedApplication] = await Promise.all([
      dashboardService.getEndpointStatus(),
      dashboardService.getIncidentSummary(),
      dashboardService.getFileTypeIncident(),
      dashboardService.getClipboardIncidents(),
      dashboardService.getTodaysFileUploadIncidents(),
      dashboardService.getPrinterIncidents(),
      dashboardService.getIncidentsByChannel(),
      dashboardService.getMailIncident(),
      dashboardService.getOrganizationIncident(),
      dashboardService.getLatestIncident(),
      dashboardService.getPreventedApplication()
    ]);

    console.log("prevented incident", PreventedApplication.data);

    setEndpointStatus(endpoint);
    setIncidentSummary(incidents.data);
    setFileTypeData(fileTypes.data);
    setClipboardData(clipboard.data);
    setFileUploadSummary(fileUpload.data);
    setPrinterData(printerdata.data);
    setincidentByChannelData(incidentbychannel.data);
    setemailIncidentData(emailIncident.data);
    setorganizationincidentData(OrganizationIncident.data);
    setLatestincidentData(LatestIncident.data);
    setPreventedApplicationData(PreventedApplication.data);

  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="flex flex-col gap-2">

      {/* ════════════════ SECTION: Overview ════════════════ */}
      {/* <SectionLabel>Overview</SectionLabel> */}

      {/* ROW 1 — Endpoint Status + 4× Malware Cards */}
      <div className="grid grid-cols-5 gap-4">

        {/* Endpoint Status */}
        <DCard className="col-span-1">
          <STitle>Endpoint Status</STitle>
          <div className="flex flex-col gap-3">
            {
              [
                {
                  label: "Total Endpoints",
                  val: endpointData?.total ?? 0,
                  max: endpointData?.total ?? 1,
                  color: "#7094ff",
                },
                {
                  label: "Active Devices",
                  val: endpointData?.active ?? 0,
                  max: endpointData?.total ?? 1,
                  color: "#22c55e",
                },
                {
                  label: "Inactive Devices",
                  val: endpointData?.inactive ?? 0,
                  max: endpointData?.total ?? 1,
                  color: "#ef4444",
                },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="dark:text-white/40 text-slate-500">{item.label}</span>
                    <span className="font-semibold" style={{ color: item.color }}>{item.val}</span>
                  </div>
                  <div className="h-1.5 rounded-full dark:bg-white/[0.06] bg-slate-100">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${(item.val / item.max) * 100}%`, background: item.color }} />
                  </div>
                </div>
              ))}
          </div>
        </DCard>



        <DCard className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[14px] font-bold dark:text-white text-slate-800 mb-2">
              Web Incident
            </p>

            <p className="text-3xl font-bold dark:text-white text-slate-800">
              {webIncident}
            </p>

            <p className="text-[10px] dark:text-white/30 text-slate-400 mt-1">
              Across all endpoints
            </p>

            <p className="text-[11px] text-emerald-400 font-semibold mt-1.5">
              ↑ 8.5%
            </p>
          </div>

          <CircleProgress
            pct={20}
            color="#7094ff"
            size={60}
            stroke={5}
            isDark={isDark}
          />
        </DCard>

        <DCard className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold dark:text-white/80 text-slate-700 mb-2">
              Network Incident
            </p>
            <p className="text-3xl font-bold dark:text-white text-slate-800">
              {networkIncident}
            </p>
            <p className="text-[10px] dark:text-white/30 text-slate-400 mt-1">
              Across all endpoints
            </p>
            <p className="text-[11px] text-emerald-400 font-semibold mt-1.5">
              ↑ 5.2%
            </p>
          </div>

          <CircleProgress
            pct={40}
            color="#22c55e"
            size={60}
            stroke={5}
            isDark={isDark}
          />
        </DCard>

        <DCard className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold dark:text-white/80 text-slate-700 mb-2">
              Mail Incident
            </p>

            <p className="text-3xl font-bold dark:text-white text-slate-800">
              {mailIncident}
            </p>

            <p className="text-[10px] dark:text-white/30 text-slate-400 mt-1">
              Across all endpoints
            </p>

            <p className="text-[11px] text-emerald-400 font-semibold mt-1.5">
              ↑ 12.4%
            </p>
          </div>

          <CircleProgress
            pct={60}
            color="#f59e0b"
            size={60}
            stroke={5}
            isDark={isDark}
          />
        </DCard>

        <DCard className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold dark:text-white/80 text-slate-700 mb-2">
              Peripheral Incident
            </p>

            <p className="text-3xl font-bold dark:text-white text-slate-800">
              {peripheralIncident}
            </p>

            <p className="text-[10px] dark:text-white/30 text-slate-400 mt-1">
              Across all endpoints
            </p>

            <p className="text-[11px] text-emerald-400 font-semibold mt-1.5">
              ↑ 3.8%
            </p>
          </div>

          <CircleProgress
            pct={80}
            color="#ef4444"
            size={60}
            stroke={5}
            isDark={isDark}
          />
        </DCard>
      </div>

      {/* ════════════════ SECTION: Incident Analysis ════════════════ */}
      {/* <SectionLabel>Incident Analysis</SectionLabel> */}

      {/* ROW 2 — Org Incident + Channel Donut + File Type */}
      <div>
        <div className="grid grid-cols-12 gap-2">

          {/* Organization Incident */}
          <DCard className="col-span-4">
            <STitle>Organization Incident</STitle>
            <OrganisationIncident data={OrganizationIncident} isDark={isDark} axisStyle={axisStyle} gridColor={gridColor} Tip={Tip} />
          </DCard>

          {/* Incident by Channel */}
          <DCard className="col-span-4">
            <STitle>Incident by Channel</STitle>

            <IncidentByChannelChart data={incidentByChannelData} isDark={isDark}></IncidentByChannelChart>
          </DCard>


          {/* Incident by File Type */}

          <DCard className="col-span-4">
            <STitle>Incident By File Type</STitle>

            <IncidentByFileType data={transformedFileTypes} />
          </DCard>

        </div>
      </div>

      {/* ════════════════ SECTION: Channel Activity ════════════════ */}
      {/* <SectionLabel>Channel Activity</SectionLabel> */}

      {/* ROW 3 — File Upload + Clipboard + Mail + Printer */}
      <div className="grid grid-cols-12 gap-2">

        {/* File Upload */}
        <DCard className="col-span-3">
          <STitle>File Upload</STitle>
          <FileUploadRadialChart data={fileUploadChartData}></FileUploadRadialChart>
        </DCard>

        {/* Clipboard Incident */}
        <DCard className="col-span-5">
          <STitle>Clipboard Incident</STitle>
          <ClipboardIncident data={transformedClipboardData} isDark={isDark} axisStyle={axisStyle} Tip={Tip} total={670}></ClipboardIncident>
        </DCard>


        <div className="col-span-4 flex flex-col gap-2">

          {/* MAIL INCIDENT */}
          <DCard className="rounded-b-none border-b border-white/2">
            <STitle>Mail Incident (7 days)</STitle>

            <MailIncidentChart data={emailIncidentData} totalIncidents="120K" growth="+25%"></MailIncidentChart>
          </DCard>

          {/* PRINTER INCIDENT */}
          <DCard className="rounded-t-none">
            <STitle>Printer Incident </STitle>
            <PrinterIncidentChart totalIncidents={printerData.totalCount} peakDay={printerData.peakDay}></PrinterIncidentChart>
          </DCard>

        </div>
      </div>

      {/* ════════════════ SECTION: Endpoint Intelligence ════════════════ */}
      {/* <SectionLabel>Endpoint Intelligence</SectionLabel> */}

      {/* ROW 4 — Endpoint Table + Prevented Apps */}
      <div className="grid grid-cols-12 gap-3">

        {/* Endpoint Status Table */}
        <DCard className="col-span-7" padding={false}>
          <LatestIncidents rows={LatestIncident} divider={divider} cardBorder={cardBorder} isDark={isDark} />
        </DCard>


        {/* Prevented Application */}
        <DCard className="col-span-5">
          <PreventedApplicationChart data={preventedApplicationData} gridColor={gridColor} axisStyle={axisStyle} Tip={Tip} />
        </DCard>
      </div>

    </div>
  )
}