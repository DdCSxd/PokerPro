// Página dinâmica para visualização de mesa por tableId
export default function TablePage({ params }: { params: { tableId: string } }) {
  return <main>Mesa {params.tableId} — Visualização (placeholder)</main>;
}
