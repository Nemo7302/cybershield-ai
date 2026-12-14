import JSZip from 'jszip';

// List of relative file paths to package into the zip
const FILE_PATHS = [
  'index.html',
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'metadata.json',
  '.env.example',
  'README.md',
  'src/main.tsx',
  'src/App.tsx',
  'src/index.css',
  'src/types/index.ts',
  'src/data/scenarios.ts',
  'src/utils/audio.ts',
  'src/utils/exporter.ts',
  'src/components/RiskDial.tsx',
  'src/components/PipelineVisualizer.tsx',
  'src/components/LiveReplayControls.tsx',
  'src/components/ThreatTimeline.tsx',
  'src/components/ExplainablePanel.tsx',
  'src/components/ActionPanel.tsx',
  'src/components/RecentScans.tsx',
  'src/components/PhoneContainer.tsx',
  'src/components/HelplineGuideModal.tsx',
  'src/components/UpiLockGuideModal.tsx',
  'src/components/CorrelationGraphModal.tsx',
  'src/components/PrivacyModal.tsx',
  'src/components/DownloadModal.tsx',
];

export async function downloadProjectZip(onProgress?: (msg: string) => void): Promise<void> {
  const zip = new JSZip();

  if (onProgress) onProgress('Gathering project files...');

  for (const filePath of FILE_PATHS) {
    try {
      if (onProgress) onProgress(`Packaging ${filePath}...`);
      const response = await fetch(`/${filePath}`);
      if (response.ok) {
        const text = await response.text();
        zip.file(filePath, text);
      }
    } catch {
      // Continue with remaining files
    }
  }

  // Ensure package.json has clean script entries
  if (onProgress) onProgress('Finalizing project archive...');

  const content = await zip.generateAsync({ type: 'blob' });

  // Trigger browser download
  const url = URL.createObjectURL(content);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'cybershield-ai-prototype.zip';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  if (onProgress) onProgress('Download ready!');
}
