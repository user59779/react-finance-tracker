interface SummaryCardProps {
  title: string;
  amount: string;
  description: string;
  type: "income" | "expense" | "balance";
}

const styles = {
  income: {
    icon: "↗",
    iconBackground: "bg-green-100",
    iconColor: "text-green-600",
    amountColor: "text-green-600",
  },
  expense: {
    icon: "↘",
    iconBackground: "bg-red-100",
    iconColor: "text-red-600",
    amountColor: "text-red-600",
  },
  balance: {
    icon: "₴",
    iconBackground: "bg-blue-100",
    iconColor: "text-blue-600",
    amountColor: "text-slate-800",
  },
};

function SummaryCard({
  title,
  amount,
  description,
  type,
}: SummaryCardProps) {
  const style = styles[type];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl font-bold ${style.iconBackground} ${style.iconColor}`}
        >
          {style.icon}
        </div>
      </div>

      <p className={`mt-4 text-2xl font-bold ${style.amountColor}`}>
        {amount}
      </p>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default SummaryCard;