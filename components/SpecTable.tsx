import { Product } from "@/types/product";

export default function SpecTable({ product }: { product: Product }) {
  const rows: [string, string][] = [
    ["Display", product.display],
    ["Processor", product.processor],
    ["RAM", product.ram.join(" / ")],
    ["Storage", product.storage.join(" / ")],
    ["Rear Camera", product.rearCamera],
    ["Front Camera", product.frontCamera],
    ["Battery", product.battery],
    ["Charging", product.charging],
    ["Operating System", product.operatingSystem],
    ["Connectivity", product.connectivity.join(", ")],
    ["Weight", product.weight],
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-border">
      <table className="w-full border-collapse text-sm">
        <tbody>
          {rows.map(([label, value], i) => (
            <tr key={label} className={i % 2 === 0 ? "bg-surface" : "bg-background"}>
              <td className="w-1/3 px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-muted sm:w-1/4">
                {label}
              </td>
              <td className="px-5 py-3.5 text-foreground">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
