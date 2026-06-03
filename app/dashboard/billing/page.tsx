import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Plan = {
  name: string;
  price: string;
  description: string;
};

const plans: Plan[] = [
  { name: "Free", price: "$0", description: "For trying the product." },
  { name: "Pro", price: "$29", description: "For growing teams." },
  { name: "Enterprise", price: "$99", description: "For organizations." },
];

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-muted-foreground">
          Choose a plan and manage your subscription.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <CardHeader className="border-b">
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-3xl font-bold">{plan.price}</div>
              <div className="text-sm text-muted-foreground">
                per user / month
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button className="w-full">Select</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
