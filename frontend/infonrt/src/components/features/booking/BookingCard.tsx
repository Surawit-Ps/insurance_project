interface BookingCardProps {
  title: string;
  description: string;
  date: string;
}

export default function BookingCard({ title, description, date }: BookingCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 mb-4">{description}</p>
      <p className="text-sm text-slate-500">วันที่: {date}</p>
    </div>
  );
}
