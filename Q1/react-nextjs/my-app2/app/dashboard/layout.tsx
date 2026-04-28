import Counter from "../components/counter";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <h1>Dashboard Layout</h1>
            <Counter />
            {children}
            <Counter />
        </div>
    );
}