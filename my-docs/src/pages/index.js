import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function Home() {
  return (
    <Layout
      title="Modular Tracking"
      description="Mobile tracking plugins and a simple data downloader for research">
      <main style={{padding: '4rem 1.5rem', maxWidth: 980, margin: '0 auto'}}>
        <h1 style={{fontSize: '2.4rem', marginBottom: '0.75rem'}}>
          Modular Tracking
        </h1>
        <p style={{fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem'}}>
          A mobile app for modular tracking (surveys, health, sensors) and a CLI
          downloader that helps you export data and generate Excel outputs.
        </p>

        <div style={{display: 'flex', gap: '0.75rem', flexWrap: 'wrap'}}>
          <Link className="button button--primary button--lg" to="/docs/intro">
            Quickstart
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/downloader/install">
            Downloads
          </Link>
        </div>

        <hr style={{margin: '2.5rem 0'}} />

        <h2 style={{fontSize: '1.4rem'}}>Typical workflow</h2>
        <ol style={{lineHeight: 1.8}}>
          <li>Download data</li>
          <li>Export files</li>
          <li>Analyze and compute results</li>
          <li>Create researcher Excel outputs</li>
        </ol>
      </main>
    </Layout>
  );
}
