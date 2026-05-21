import { UsersRound } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TEAM } from "@/lib/data";

export function TeamSection() {
  return (
    <section id="team" className="relative py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
        <div className="flex flex-col gap-4">
          <SectionKicker number="06" label="Үйл ажиллагааны баг" />
          <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
            Нээлтийн эрсдэл бүрийг хэн хариуцах вэ.
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white/65">
            Эхний жижиглэнгийн туршилтын өмнө дүр бүр тодорхой хүлээлгэж өгөх зүйлтэй байвал гэр бүлийн баг хурдан хөдөлж чадна.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <Card key={member.role} className="border-white/10 bg-card/75">
              <CardHeader>
                <span className="flex size-10 items-center justify-center rounded-lg border border-gold/25 bg-gold/10 text-gold">
                  <UsersRound aria-hidden="true" />
                </span>
                <CardTitle>{member.role}</CardTitle>
                <CardDescription>{member.person}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-white/55">{member.responsibility}</p>
                <p className="mt-4 text-xs leading-5 text-steam">
                  Анхны хүлээлгэн өгөх зүйл: {member.immediateDeliverable}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionKicker({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium uppercase tracking-widest text-primary">{number}</span>
      <span className="h-px w-20 bg-gradient-to-r from-primary/50 to-transparent" />
      <span className="text-sm uppercase tracking-widest text-white/55">{label}</span>
    </div>
  );
}
