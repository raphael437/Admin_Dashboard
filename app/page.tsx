import AppareaChart from '@/components/AppareaChart';
import AppbarChart from '@/components/AppbarChart';
import ApppieChart from '@/components/ApppieChart';
import CardList from '@/components/CardList';
import TodoList from '@/components/TodoList';

export default function Home() {
  return (
    <div className=" grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground rounded-lg lg:col-span-2  xl:col-span-1 2xl:col-span-2">
        <AppbarChart />
      </div>
      <div className="bg-primary-foreground rounded-lg">
        <CardList title="transactions" />
      </div>
      <div className="bg-primary-foreground rounded-lg">
        <ApppieChart />
      </div>
      <div className="bg-primary-foreground rounded-lg">
        <TodoList />
      </div>
      <div className="bg-primary-foreground rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppareaChart />
      </div>
      <div className="bg-primary-foreground rounded-lg">
        <CardList title="Popular Content" />
      </div>
    </div>
  );
}
