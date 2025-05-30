import SocialMediaPostForm from '@/components/forms/SocialMediaPostForm';
import { Separator } from '@/components/ui/separator';

export default function SocialMediaToolPage() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Social Media Post Generator</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Quickly create engaging social media posts for your events using AI.
        </p>
      </section>
      
      <Separator />
      
      <SocialMediaPostForm />
    </div>
  );
}
