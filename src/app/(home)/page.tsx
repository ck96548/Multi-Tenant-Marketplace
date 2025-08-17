import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
  return (

    <div className="flex flex-col gap-y-4 m-4">
      <div>
        <Button variant={"elevated"}>Hard works</Button>
      </div>
      <div>
        <Input placeholder="Type here..." />
      </div>
      <div>
        <Progress  value={50}/>
      </div>
      <div>
        <Textarea></Textarea>
      </div>
      <div>
        <Checkbox></Checkbox>
      </div>
    </div>
  );
}
