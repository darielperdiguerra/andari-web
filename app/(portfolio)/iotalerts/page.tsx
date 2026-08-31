"use client";

import { useState } from "react";

const IOT_API_BASE = process.env.NEXT_PUBLIC_ALERTING_API_URL || "https://andari-iotalert.onrender.com";

interface ActiveAlertRecord {
  messageId: string;
  deviceId: string;
  mainAlertCode: string;
  subAlertCode: string;
  alertType: number;
  ingestedAt: string;
}

interface AlertLogRecord {
  correlationId?: string; // Persistent ID for notification correlation
  messageId: string;
  deviceId: string;
  mainAlertCode: string;
  subAlertCode: string;
  alertType: number;
  status: string; // "Active" | "Cleared"
  raisedAt: string;
  clearedAt: string | null;
}

export default function IotAlertsPage() {
  // Ingest/Clear Form State
  const [deviceId, setDeviceId] = useState("DEV-1002");
  const [mainAlertCode, setMainAlertCode] = useState("232");
  const [subAlertCode, setSubAlertCode] = useState("22221");
  const [alertType, setAlertType] = useState<number>(0);
  const [isIngesting, setIsIngesting] = useState(false);
  const [actionStatus, setActionStatus] = useState<string | null>(null);

  // Active Query State
  const [queryDeviceIds, setQueryDeviceIds] = useState("DEV-1002");
  const [activeAlerts, setActiveAlerts] = useState<ActiveAlertRecord[]>([]);
  const [isQuerying, setIsQuerying] = useState(false);

  // History Logs State
  const [logDeviceId, setLogDeviceId] = useState("DEV-1002");
  const [deviceLogs, setDeviceLogs] = useState<AlertLogRecord[]>([]);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);

  // 1. Ingest Alert or Clear Active Alert
  const handleIngestOrClear = async (action: "raise" | "clear") => {
    setIsIngesting(true);
    setActionStatus(null);

    const payload = {
      type: "TelemetryAlert",
      version: 0,
      messageId: crypto.randomUUID(),
      timeStamp: new Date().toISOString(),
      message: {
        timestamp: new Date().toISOString(),
        deviceId: deviceId.trim(),
        alerts:
          action === "raise"
            ? [
                {
                  mainAlertCode: mainAlertCode.trim(),
                  subAlertCode: subAlertCode.trim(),
                  alertType: Number(alertType),
                },
              ]
            : [], // Empty array triggers clear logic & recovery notification in API
      },
    };

    try {
      const res = await fetch(`${IOT_API_BASE}/api/v1/telemetry/alerts/ingest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`API HTTP Error: ${res.status}`);

      setActionStatus(
        action === "raise"
          ? `Alert raised for ${deviceId} (Code: ${mainAlertCode}/${subAlertCode})`
          : `Active alerts cleared for device ${deviceId}`
      );

      // Auto-refresh active query and logs
      fetchActiveAlerts();
      fetchLogsForDevice(deviceId);
    } catch (err: any) {
      setActionStatus(`Error: ${err.message || "Failed to transmit payload"}`);
    } finally {
      setIsIngesting(false);
    }
  };

  // 2. Query Active Alerts
  const fetchActiveAlerts = async () => {
    setIsQuerying(true);
    const deviceIdsArray = queryDeviceIds
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean);

    try {
      const res = await fetch(`${IOT_API_BASE}/web/api/v1/alerts/activealerts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceIds: deviceIdsArray }),
      });

      if (!res.ok) throw new Error("Failed to query active alerts.");

      const data = await res.json();
      setActiveAlerts(data.activeAlerts || []);
    } catch (err) {
      setActiveAlerts([]);
    } finally {
      setIsQuerying(false);
    }
  };

  // 3. Fetch Device History Logs
  const fetchLogsForDevice = async (targetDeviceId: string) => {
    if (!targetDeviceId.trim()) return;
    setIsLoadingLogs(true);

    try {
      const res = await fetch(
        `${IOT_API_BASE}/api/v1/telemetry/logs/${encodeURIComponent(targetDeviceId.trim())}`
      );
      if (!res.ok) throw new Error("Failed to fetch logs.");

      const data = await res.json();
      setDeviceLogs(data.logs || []);
    } catch (err) {
      setDeviceLogs([]);
    } finally {
      setIsLoadingLogs(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FBFBFB] text-[#1A1A1A] py-16 px-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* PAGE HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EDEDED] pb-6">
          <div>
            <h1 className="text-xl font-black uppercase tracking-[0.2em] text-[#1A1A1A]">
              Telemetry & IoT Alerts
            </h1>
            <p className="text-xs text-[#A1A1A1] mt-1 italic">
              Interactive test console for Andari IoT Alert Pipeline
            </p>
          </div>
          <a
            href={`${IOT_API_BASE}/swagger/index.html`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#0070F3] border border-[#0070F3]/30 px-3 py-1.5 rounded hover:bg-[#0070F3]/5 transition-colors uppercase tracking-wider"
          >
            Open Swagger Spec ↗
          </a>
        </div>

        {/* SECTION 1: INGEST / CLEAR TELEMETRY */}
        <section className="bg-white border border-[#EDEDED] rounded-xl p-6 space-y-6 shadow-sm">
          <div className="border-b border-[#EDEDED] pb-3">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A]">
              1. Ingest or Clear Alert Payload
            </h2>
            <p className="text-[11px] text-[#A1A1A1] mt-0.5">
              Send active codes or pass an empty list to resolve alerts and trigger recovery notifications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">
                Device ID
              </label>
              <input
                type="text"
                value={deviceId}
                onChange={(e) => setDeviceId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">
                Main Alert Code
              </label>
              <input
                type="text"
                value={mainAlertCode}
                onChange={(e) => setMainAlertCode(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">
                Sub Alert Code
              </label>
              <input
                type="text"
                value={subAlertCode}
                onChange={(e) => setSubAlertCode(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">
                Alert Type
              </label>
              <input
                type="number"
                value={alertType}
                onChange={(e) => setAlertType(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => handleIngestOrClear("raise")}
              disabled={isIngesting}
              className="px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white bg-[#1A1A1A] rounded-md hover:bg-[#333333] transition-colors disabled:opacity-50"
            >
              {isIngesting ? "Transmitting..." : "Raise Alert"}
            </button>
            <button
              onClick={() => handleIngestOrClear("clear")}
              disabled={isIngesting}
              className="px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#DA1E28] border border-[#DA1E28]/30 rounded-md hover:bg-[#DA1E28]/5 transition-colors disabled:opacity-50"
            >
              Clear Device Alerts
            </button>
          </div>

          {actionStatus && (
            <p className="text-[11px] font-mono text-[#0070F3] bg-[#0070F3]/5 p-2.5 rounded border border-[#0070F3]/20">
              {actionStatus}
            </p>
          )}
        </section>

        {/* SECTION 2: QUERY ACTIVE ALERTS */}
        <section className="bg-white border border-[#EDEDED] rounded-xl p-6 space-y-6 shadow-sm">
          <div className="border-b border-[#EDEDED] pb-3 flex justify-between items-center">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A]">
                2. Active Alerts Monitor
              </h2>
              <p className="text-[11px] text-[#A1A1A1] mt-0.5">
                Query devices with active triggered states.
              </p>
            </div>
            <button
              onClick={fetchActiveAlerts}
              disabled={isQuerying}
              className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] underline cursor-pointer"
            >
              {isQuerying ? "Querying..." : "Refresh Active"}
            </button>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={queryDeviceIds}
              onChange={(e) => setQueryDeviceIds(e.target.value)}
              placeholder="Filter by Device IDs (comma-separated, e.g. DEV-1002, DEV-1003)"
              className="flex-1 px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A]"
            />
            <button
              onClick={fetchActiveAlerts}
              className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white bg-[#1A1A1A] rounded-md"
            >
              Filter
            </button>
          </div>

          {/* ACTIVE ALERTS TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#EDEDED] text-[9px] font-black uppercase tracking-wider text-[#A1A1A1]">
                  <th className="py-2">Device ID</th>
                  <th className="py-2">Main Code</th>
                  <th className="py-2">Sub Code</th>
                  <th className="py-2">Type</th>
                  <th className="py-2">Ingested At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDEDED]">
                {activeAlerts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[11px] text-[#A1A1A1] italic">
                      No active alerts found for target device(s).
                    </td>
                  </tr>
                ) : (
                  activeAlerts.map((alert, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-2.5 font-bold">{alert.deviceId}</td>
                      <td className="py-2.5 font-mono text-[#DA1E28]">{alert.mainAlertCode}</td>
                      <td className="py-2.5 font-mono">{alert.subAlertCode}</td>
                      <td className="py-2.5">{alert.alertType}</td>
                      <td className="py-2.5 text-[#A1A1A1]">
                        {new Date(alert.ingestedAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 3: DEVICE LOG HISTORY */}
        <section className="bg-white border border-[#EDEDED] rounded-xl p-6 space-y-6 shadow-sm">
          <div className="border-b border-[#EDEDED] pb-3">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A]">
              3. Device Historical Logs
            </h2>
            <p className="text-[11px] text-[#A1A1A1] mt-0.5">
              Inspect full audit log of raised and cleared states per device.
            </p>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={logDeviceId}
              onChange={(e) => setLogDeviceId(e.target.value)}
              placeholder="Enter Device ID"
              className="flex-1 px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A]"
            />
            <button
              onClick={() => fetchLogsForDevice(logDeviceId)}
              className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white bg-[#1A1A1A] rounded-md"
            >
              Fetch History
            </button>
          </div>

          {/* LOGS TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#EDEDED] text-[9px] font-black uppercase tracking-wider text-[#A1A1A1]">
                  <th className="py-2">Status</th>
                  <th className="py-2">Correlation ID</th>
                  <th className="py-2">Main Code</th>
                  <th className="py-2">Sub Code</th>
                  <th className="py-2">Raised At</th>
                  <th className="py-2">Cleared At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDEDED]">
                {isLoadingLogs ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-[11px] text-[#A1A1A1]">
                      Loading device history...
                    </td>
                  </tr>
                ) : deviceLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-[11px] text-[#A1A1A1] italic">
                      No log history recorded for this device yet.
                    </td>
                  </tr>
                ) : (
                  deviceLogs.map((log, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-2.5">
                        <span
                          className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                            log.status === "Active"
                              ? "bg-[#DA1E28]/10 text-[#DA1E28]"
                              : "bg-emerald-500/10 text-emerald-600"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="py-2.5 font-mono text-[10px] text-[#0070F3]">
                        {log.correlationId ? `${log.correlationId.slice(0, 8)}...` : "—"}
                      </td>
                      <td className="py-2.5 font-mono">{log.mainAlertCode}</td>
                      <td className="py-2.5 font-mono">{log.subAlertCode}</td>
                      <td className="py-2.5 text-[#A1A1A1]">
                        {new Date(log.raisedAt).toLocaleString()}
                      </td>
                      <td className="py-2.5 text-[#A1A1A1]">
                        {log.clearedAt ? new Date(log.clearedAt).toLocaleString() : "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}