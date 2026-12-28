"use client";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@chorka/ui/components/attachment";
import { Avatar, AvatarFallback } from "@chorka/ui/components/avatar";
import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@chorka/ui/components/bubble";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@chorka/ui/components/code-block";
import { Marker, MarkerContent } from "@chorka/ui/components/marker";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
} from "@chorka/ui/components/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@chorka/ui/components/message-scroller";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@chorka/ui/components/trace";
import { useHighlightedCode } from "@chorka/ui/hooks/use-highlighted-code";
import {
  CheckIcon,
  FilePdfIcon,
  ImageIcon,
  XIcon,
} from "@phosphor-icons/react";
import { Demo } from "./demo";

const CODE = `const share = splitMonthlyResult(profit);
console.log(formatDzd(share));`;
const CHAT = [
  { mine: true, text: "Bonjour, quand commence mon dépôt ?" },
  { mine: false, text: "Le 1er du mois prochain." },
  { mine: true, text: "Et si le mois est en perte ?" },
  { mine: false, text: "Vous partagez la perte, sans frais." },
  { mine: true, text: "Merci, c’est clair." },
];

export function MessageDemos() {
  const lines = useHighlightedCode(CODE, "ts");

  return (
    <>
      <Demo name="message, bubble, marker">
        <div className="flex w-full flex-col gap-4">
          <Marker variant="separator">
            <MarkerContent>Aujourd’hui</MarkerContent>
          </Marker>
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>CH</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>Votre reçu est accepté.</BubbleContent>
                <BubbleReactions>
                  <CheckIcon aria-label="Lu" />
                </BubbleReactions>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              <Bubble align="end">
                <BubbleContent>Merci pour votre aide.</BubbleContent>
              </Bubble>
              <MessageFooter>Envoyé à 14:20</MessageFooter>
            </MessageContent>
          </Message>
        </div>
      </Demo>
      <Demo name="message-scroller">
        <div className="h-52 w-full">
          <MessageScrollerProvider>
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent>
                  {CHAT.map(({ mine, text }) => (
                    <MessageScrollerItem key={text} messageId={text}>
                      <Message align={mine ? "end" : "start"}>
                        <MessageContent>
                          <Bubble
                            align={mine ? "end" : "start"}
                            variant={mine ? "default" : "muted"}
                          >
                            <BubbleContent>{text}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
        </div>
      </Demo>
      <Demo name="attachment">
        <AttachmentGroup>
          <Attachment>
            <AttachmentMedia>
              <FilePdfIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>recu-janvier.pdf</AttachmentTitle>
              <AttachmentDescription>240 Ko</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Retirer recu-janvier.pdf">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment state="error">
            <AttachmentMedia>
              <ImageIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>photo.png</AttachmentTitle>
              <AttachmentDescription>Fichier trop lourd</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </AttachmentGroup>
      </Demo>
      <Demo name="trace">
        <Trace>
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceTitle>Résultats de décembre</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <Trace>
                <TraceLine>
                  <TraceIcon>
                    <CheckIcon />
                  </TraceIcon>
                  <TraceTitle>Commandes livrées</TraceTitle>
                  <TraceDescription>24 boutiques</TraceDescription>
                </TraceLine>
                <TraceLine status="running">
                  <TraceTitle>Calcul des parts</TraceTitle>
                </TraceLine>
                <TraceLine status="pending">
                  <TraceTitle>Publication</TraceTitle>
                </TraceLine>
              </Trace>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </Trace>
      </Demo>
      <Demo name="code-block" wide>
        <CodeBlock className="w-full">
          <CodeBlockHeader>
            <CodeBlockTitle>share.ts</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={CODE} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>
            {lines.map((line, index) => (
              <CodeBlockLine key={index}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
      </Demo>
    </>
  );
}
