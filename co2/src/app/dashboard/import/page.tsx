'use client';

import React, { useState, useCallback } from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import RoleGuard from '@/components/auth/RoleGuard';
import { Upload, FileSpreadsheet, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

type ImportStatus = 'idle' | 'uploading' | 'parsing' | 'validating' | 'success' | 'error';

export default function ImportPage() {
  const { industryConfig } = useIndustryStore();
  const [status, setStatus] = useState<ImportStatus>('idle');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleFile = useCallback((file: File) => {
    const validTypes = ['.csv', '.xlsx', '.xls'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    if (!validTypes.includes(ext)) {
      setError(`Invalid file type: ${ext}. Supported formats: CSV, XLSX, XLS`);
      setStatus('error');
      return;
    }

    setFileName(file.name);
    setError('');
    setStatus('uploading');

    // Simulate upload + parse
    setTimeout(() => setStatus('parsing'), 500);
    setTimeout(() => setStatus('validating'), 1000);
    setTimeout(() => setStatus('success'), 1800);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  if (!industryConfig) return null;

  return (
    <RoleGuard
      allowedRoles={['super_admin', 'admin']}
      fallback={
        <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          <AlertTriangle size={32} style={{ color: 'var(--color-accent-warning)' }} />
          <p style={{ marginTop: 'var(--space-3)', color: 'var(--color-text-secondary)' }}>
            You don't have permission to access Data Import. Contact your administrator.
          </p>
        </div>
      }
    >
      <div>
        <div className="page-header">
          <div>
            <h1 className="page-header__title">Data Import</h1>
            <p className="page-header__subtitle">Upload company and operational data for {industryConfig.name}</p>
          </div>
        </div>

        {/* Drop zone */}
        <div
          className="card"
          style={{
            padding: 'var(--space-10)',
            textAlign: 'center',
            border: `2px dashed ${dragActive ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
            cursor: 'pointer',
            transition: 'border-color 200ms ease',
          }}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <input
            id="file-input"
            type="file"
            accept=".csv,.xlsx,.xls"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />

          {status === 'idle' && (
            <>
              <Upload size={40} style={{ color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-3)' }} />
              <p style={{ fontWeight: 600 }}>Drop CSV or XLSX file here</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-tertiary)' }}>or click to browse</p>
            </>
          )}

          {(status === 'uploading' || status === 'parsing' || status === 'validating') && (
            <>
              <FileSpreadsheet size={40} style={{ color: 'var(--color-accent-primary)', marginBottom: 'var(--space-3)' }} />
              <p style={{ fontWeight: 600 }}>{fileName}</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent-primary)' }}>
                {status === 'uploading' ? 'Uploading...' : status === 'parsing' ? 'Parsing file...' : 'Validating data...'}
              </p>
            </>
          )}

          {status === 'success' && (
            <>
              <CheckCircle size={40} style={{ color: 'var(--color-accent-success)', marginBottom: 'var(--space-3)' }} />
              <p style={{ fontWeight: 600, color: 'var(--color-accent-success)' }}>Import Successful</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{fileName} — All rows validated</p>
              <button className="btn btn--secondary btn--sm" style={{ marginTop: 'var(--space-3)' }} onClick={(e) => { e.stopPropagation(); setStatus('idle'); setFileName(''); }}>
                Import Another
              </button>
            </>
          )}

          {status === 'error' && (
            <>
              <XCircle size={40} style={{ color: 'var(--color-accent-error)', marginBottom: 'var(--space-3)' }} />
              <p style={{ fontWeight: 600, color: 'var(--color-accent-error)' }}>Import Failed</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{error}</p>
              <button className="btn btn--secondary btn--sm" style={{ marginTop: 'var(--space-3)' }} onClick={(e) => { e.stopPropagation(); setStatus('idle'); setError(''); }}>
                Try Again
              </button>
            </>
          )}
        </div>

        {/* Import format guide */}
        <div className="card" style={{ marginTop: 'var(--space-5)' }}>
          <h3 className="card-title">Supported Formats</h3>
          <div style={{ marginTop: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {[
              { format: 'CSV', desc: 'Comma-separated values with headers in the first row' },
              { format: 'XLSX', desc: 'Microsoft Excel workbook (OpenXML)' },
              { format: 'XLS', desc: 'Legacy Microsoft Excel format' },
            ].map((f) => (
              <div key={f.format} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '6px 0', borderBottom: '1px solid var(--color-border)' }}>
                <span className="font-mono" style={{ fontWeight: 600 }}>{f.format}</span>
                <span style={{ color: 'var(--color-text-secondary)' }}>{f.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
