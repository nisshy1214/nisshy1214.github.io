import { GithubIcon } from "@/components/GithubIcon"
import { homeContent, siteConfig } from "@/config"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      {/* ヒーロー */}
      <section className="flex flex-col items-center py-16 text-center sm:py-24">
        <div className="flex size-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
          {siteConfig.name.charAt(0)}
        </div>
        <Badge variant="secondary" className="mt-6">
          {homeContent.greeting}
        </Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          {homeContent.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{homeContent.role}</p>
        {homeContent.intro && (
          <p className="mt-6 max-w-xl text-pretty text-muted-foreground">
            {homeContent.intro}
          </p>
        )}
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
        >
          <GithubIcon />
          GitHub
        </a>
      </section>

      {/* プロフィール概要 */}
      <section className="grid gap-4 pb-12 sm:grid-cols-3">
        {homeContent.facts.map((fact) => (
          <Card key={fact.label}>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">{fact.label}</p>
              <p className="mt-1 font-medium">{fact.value}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
