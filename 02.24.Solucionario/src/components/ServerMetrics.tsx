interface ServerMetricsProps {
    label: string ;
    value: string;
}
export default function ServerMetrics({ label, value }: ServerMetricsProps) {
    return (
        <div className="metric-col">
            <section className="metric-label">{label}</section>
            <section className="metric-value">{value}</section>
   
        </div>
    );
}