'use client';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import type { CertificateScores } from "@/lib/types";
import { Download, Share2 } from "lucide-react";

export function CertificateScoreCard({ scores }: { scores: CertificateScores }) {
  const scoreColor =
    scores.grade === 'A' ? 'bg-green-500' :
    scores.grade === 'B' ? 'bg-yellow-500' : 'bg-red-500';

  const ScoreRow = ({ label, score }: { label: string; score: number }) => (
    <div className="flex justify-between items-center text-sm">
      <p className="text-muted-foreground">{label}:</p>
      <p className="font-medium">{score}/100</p>
    </div>
  );

  return (
    <Card className="w-full max-w-md frost-glass">
      <CardHeader className="items-center text-center">
        <CardTitle>Network Security Certificate</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6">
        <div className="text-center p-6 rounded-lg border-2 border-primary/50 bg-primary/10">
            <p className="text-sm text-primary font-semibold">Security Grade</p>
            <p className={`text-7xl font-bold text-primary`}>{scores.grade}</p>
        </div>
        
        <div className="w-full space-y-2">
          <ScoreRow label="TLS Handshake" score={scores.tlsHandshake} />
          <ScoreRow label="Certificate Validity" score={scores.certificateValidity} />
          <ScoreRow label="Cipher Strength" score={scores.cipherStrength} />
          <ScoreRow label="Key Strength" score={scores.keyStrength} />
          <Separator className="my-2" />
          <div className="flex justify-between items-center text-base font-bold">
            <p>Overall:</p>
            <p>{scores.overall}/100</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center gap-4">
        <Button variant="outline"><Download className="mr-2"/> Download PDF</Button>
        <Button><Share2 className="mr-2"/> Share Link</Button>
      </CardFooter>
    </Card>
  );
}
