"use client"

import * as React from "react"
import {
  IconArrowLeft,
  IconArrowRight,
  IconBold,
  IconPlus,
  IconSearch,
} from "@tabler/icons-react"
import { cn } from "cn"

import { DocsSection } from "@/components/docs/docs-content"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Kbd } from "@/components/ui/kbd"
import {
  RadioGroup,
  RadioGroupCard,
  RadioGroupCardDescription,
  RadioGroupCardTitle,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toggle } from "@/components/ui/toggle"

const sizes = ["sm", "default", "lg"] as const
const roles = { editor: "Editor", viewer: "Viewer" }

function RoleSelect({
  label,
  empty,
  ...props
}: Omit<React.ComponentProps<typeof SelectTrigger>, "children"> & {
  label: string
  empty?: boolean
}) {
  return (
    <Select items={roles} defaultValue={empty ? null : "editor"}>
      <SelectTrigger aria-label={label} {...props}>
        <SelectValue placeholder="Choose a role" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="editor">Editor</SelectItem>
        <SelectItem value="viewer">Viewer</SelectItem>
      </SelectContent>
    </Select>
  )
}

function Row({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

function ControlSheet({ surface }: { surface: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <Row label="Buttons">
        <Button>Save changes</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="ghost">Discard</Button>
        <Button variant="destructive">Delete</Button>
      </Row>
      <Row label="Disabled and loading">
        <Button disabled>Save changes</Button>
        <Button variant="secondary" disabled>
          Cancel
        </Button>
        <Button variant="secondary" loading>
          Saving
        </Button>
      </Row>
      <Row label="Small, default and large line up">
        {sizes.map((size) => (
          <div key={size} className="flex w-full items-center gap-2">
            <Input
              size={size}
              aria-label={`Email, ${size}, ${surface}`}
              placeholder="jane@example.com"
              className="flex-1"
            />
            <RoleSelect size={size} label={`Role, ${size}, ${surface}`} />
            <Button size={size}>Invite</Button>
          </div>
        ))}
      </Row>
      <Row label="Filled, invalid, read-only and disabled inputs">
        <Input
          aria-label={`Name, filled, ${surface}`}
          defaultValue="Jane Appleseed"
        />
        <Input
          aria-label={`Email, invalid, ${surface}`}
          aria-invalid
          defaultValue="jane@example"
        />
        <Input
          aria-label={`Workspace, read-only, ${surface}`}
          readOnly
          defaultValue="acme-inc"
        />
        <Input
          aria-label={`Region, disabled, ${surface}`}
          disabled
          defaultValue="Frankfurt"
        />
      </Row>
      <Row label="Empty, invalid and disabled selects">
        <RoleSelect empty label={`Role, empty, ${surface}`} />
        <RoleSelect aria-invalid label={`Role, invalid, ${surface}`} />
        <RoleSelect disabled label={`Role, disabled, ${surface}`} />
      </Row>
      <Row label="Icon and joined buttons">
        <Button variant="secondary" size="icon-sm" aria-label="Add member">
          <IconPlus />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Add member">
          <IconPlus />
        </Button>
        <ButtonGroup aria-label="Pages">
          <Button variant="secondary" size="icon" aria-label="Previous page">
            <IconArrowLeft />
          </Button>
          <Button variant="secondary">Page 2</Button>
          <Button variant="secondary" size="icon" aria-label="Next page">
            <IconArrowRight />
          </Button>
        </ButtonGroup>
      </Row>
      <Row label="Input group and code">
        <InputGroup className="flex-1">
          <InputGroupAddon>
            <IconSearch />
          </InputGroupAddon>
          <InputGroupInput
            aria-label={`Search, ${surface}`}
            placeholder="Search members"
          />
          <InputGroupAddon align="inline-end">
            <Kbd>K</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <InputOTP aria-label={`Code, ${surface}`} length={4} defaultValue="42">
          <InputOTPGroup>
            {[0, 1, 2, 3].map((slot) => (
              <InputOTPSlot key={slot} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </Row>
      <Row label="Off, on, invalid and disabled choices">
        <Checkbox aria-label={`Off, ${surface}`} />
        <Checkbox aria-label={`On, ${surface}`} defaultChecked />
        <Checkbox aria-label={`Mixed, ${surface}`} indeterminate />
        <Checkbox aria-label={`Invalid, ${surface}`} aria-invalid />
        <Checkbox aria-label={`Disabled, ${surface}`} disabled />
        <RadioGroup
          aria-label={`Size, ${surface}`}
          defaultValue="small"
          className="flex w-auto"
        >
          <RadioGroupItem value="small" aria-label="Small" />
          <RadioGroupItem value="large" aria-label="Large" />
        </RadioGroup>
        <Switch aria-label={`Alerts, ${surface}`} />
        <Switch aria-label={`Digest, ${surface}`} defaultChecked />
      </Row>
      <Row label="Choice cards">
        <RadioGroup
          aria-label={`Plan, ${surface}`}
          variant="card"
          defaultValue="solo"
          className="sm:grid-cols-2"
        >
          <RadioGroupCard value="solo">
            <RadioGroupCardTitle>Solo</RadioGroupCardTitle>
            <RadioGroupCardDescription>One person</RadioGroupCardDescription>
          </RadioGroupCard>
          <RadioGroupCard value="team">
            <RadioGroupCardTitle>Team</RadioGroupCardTitle>
            <RadioGroupCardDescription>Up to ten</RadioGroupCardDescription>
          </RadioGroupCard>
        </RadioGroup>
      </Row>
      <Row label="Tabs and toggles">
        <Tabs defaultValue="preview">
          <TabsList aria-label={`View, ${surface}`}>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
          </TabsList>
        </Tabs>
        <ToggleGroup
          aria-label={`Align, ${surface}`}
          variant="outline"
          spacing={0}
          defaultValue={["left"]}
        >
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
        <Toggle aria-label={`Bold, ${surface}`} defaultPressed>
          <IconBold />
        </Toggle>
      </Row>
      <Row label="Surfaces">
        <Card size="sm" className="w-full">
          <CardHeader>
            <CardTitle>Members</CardTitle>
            <CardDescription>
              People who can open this workspace
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Jane Appleseed</TableCell>
                  <TableCell>Editor</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Sam Rivera</TableCell>
                  <TableCell>Viewer</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Alert>
          <AlertTitle>Invite sent</AlertTitle>
          <AlertDescription>Jane has 7 days to accept it.</AlertDescription>
        </Alert>
        <Accordion variant="outline" className="w-full">
          <AccordionItem value="seats">
            <AccordionTrigger>How do seats work?</AccordionTrigger>
            <AccordionContent>Each person uses one seat.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="roles">
            <AccordionTrigger>What can viewers do?</AccordionTrigger>
            <AccordionContent>Viewers can read and comment.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Row>
      <Row label="Badges">
        <Badge variant="success">
          <BadgeDot />
          Active
        </Badge>
        <Badge variant="warning">
          <BadgeDot />
          Pending
        </Badge>
        <Badge>Draft</Badge>
        <Badge appearance="muted">Archived</Badge>
        <Badge appearance="solid">New</Badge>
      </Row>
    </div>
  )
}

const surfaces = [
  { name: "page", className: "bg-background" },
  { name: "panel", className: "bg-muted" },
  { name: "popover", className: "bg-popover shadow-md" },
]

function ControlStates() {
  return (
    <DocsSection
      title="Controls"
      description="Controls and surfaces on every background. Hover, press and tab through them. Switch the site theme for the other mode."
    >
      <div className="flex flex-col gap-4">
        {surfaces.map((surface) => (
          <div
            key={surface.name}
            className={cn("rounded-xl p-4 sm:p-6", surface.className)}
          >
            <ControlSheet surface={surface.name} />
          </div>
        ))}
        <div className="dark rounded-xl bg-background p-4 text-foreground sm:p-6">
          <ControlSheet surface="dark page" />
        </div>
        <div className="dark rounded-xl bg-muted p-4 text-foreground sm:p-6">
          <ControlSheet surface="dark panel" />
        </div>
      </div>
    </DocsSection>
  )
}

export { ControlStates }
