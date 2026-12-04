import { defineAction } from "astro:actions"

import {
  arcaneSchema,
  beszelSchema,
  controldSchema,
  cupSchema,
  dockstackSchema,
  gatusSchema,
  godoxySchema,
  hermesSchema,
  iframeSchema,
  jellyfinSchema,
  karakeepSchema,
  kavitaSchema,
  komodoSchema,
  nextdnsSchema,
  ourHomeSchema,
  pocketIdSchema,
  prowlarrSchema,
  proxmoxSchema,
  qbittorrentSchema,
  radarrSchema,
  rssSchema,
  sonarrSchema,
  subtrackerSchema,
  traefikSchema,
  uptimeKumaSchema,
  vinceSchema,
  zhermexSchema,
} from "~/lib/widgets"

import * as arcane from "../lib/widgets/arcane"
import * as beszel from "../lib/widgets/beszel"
import * as controld from "../lib/widgets/controld"
import * as cup from "../lib/widgets/cup"
import * as dockstack from "../lib/widgets/dockstack"
import * as gatus from "../lib/widgets/gatus"
import * as godoxy from "../lib/widgets/godoxy"
import * as hermes from "../lib/widgets/hermes"
import * as iframe from "../lib/widgets/iframe"
import * as jellyfin from "../lib/widgets/jellyfin"
import * as karakeep from "../lib/widgets/karakeep"
import * as kavita from "../lib/widgets/kavita"
import * as komodo from "../lib/widgets/komodo"
import * as nextdns from "../lib/widgets/nextdns"
import * as ourHome from "../lib/widgets/our-home"
import * as pocketId from "../lib/widgets/pocket-id"
import * as prowlarr from "../lib/widgets/prowlarr"
import * as proxmox from "../lib/widgets/proxmox"
import * as qbittorrent from "../lib/widgets/qbittorrent"
import * as radarr from "../lib/widgets/radarr"
import * as rss from "../lib/widgets/rss"
import * as sonarr from "../lib/widgets/sonarr"
import * as subtracker from "../lib/widgets/subtracker"
import * as traefik from "../lib/widgets/traefik"
import * as uptimeKuma from "../lib/widgets/uptime-kuma"
import * as vince from "../lib/widgets/vince"
import * as zhermex from "../lib/widgets/zhermex"

export const widget = {
  arcane: defineAction({
    input: arcaneSchema.shape.config,
    handler: arcane.getWidgetData,
  }),
  beszel: defineAction({
    input: beszelSchema.shape.config,
    handler: beszel.getWidgetData,
  }),
  controld: defineAction({
    input: controldSchema.shape.config,
    handler: controld.getWidgetData,
  }),
  cup: defineAction({
    input: cupSchema.shape.config,
    handler: cup.getWidgetData,
  }),
  gatus: defineAction({
    input: gatusSchema.shape.config,
    handler: gatus.getWidgetData,
  }),
  godoxy: defineAction({
    input: godoxySchema.shape.config,
    handler: godoxy.getWidgetData,
  }),
  karakeep: defineAction({
    input: karakeepSchema.shape.config,
    handler: karakeep.getWidgetData,
  }),
  jellyfin: defineAction({
    input: jellyfinSchema.shape.config,
    handler: jellyfin.getWidgetData,
  }),
  kavita: defineAction({
    input: kavitaSchema.shape.config,
    handler: kavita.getWidgetData,
  }),
  komodo: defineAction({
    input: komodoSchema.shape.config,
    handler: komodo.getWidgetData,
  }),
  nextdns: defineAction({
    input: nextdnsSchema.shape.config,
    handler: nextdns.getWidgetData,
  }),
  "our-home": defineAction({
    input: ourHomeSchema.shape.config,
    handler: ourHome.getWidgetData,
  }),
  "pocket-id": defineAction({
    input: pocketIdSchema.shape.config,
    handler: pocketId.getWidgetData,
  }),
  prowlarr: defineAction({
    input: prowlarrSchema.shape.config,
    handler: prowlarr.getWidgetData,
  }),
  proxmox: defineAction({
    input: proxmoxSchema.shape.config,
    handler: proxmox.getWidgetData,
  }),
  qbittorrent: defineAction({
    input: qbittorrentSchema.shape.config,
    handler: qbittorrent.getWidgetData,
  }),
  radarr: defineAction({
    input: radarrSchema.shape.config,
    handler: radarr.getWidgetData,
  }),
  rss: defineAction({
    input: rssSchema.shape.config,
    handler: rss.getWidgetData,
  }),
  sonarr: defineAction({
    input: sonarrSchema.shape.config,
    handler: sonarr.getWidgetData,
  }),
  subtracker: defineAction({
    input: subtrackerSchema.shape.config,
    handler: subtracker.getWidgetData,
  }),
  "uptime-kuma": defineAction({
    input: uptimeKumaSchema.shape.config,
    handler: uptimeKuma.getWidgetData,
  }),
  vince: defineAction({
    input: vinceSchema.shape.config,
    handler: vince.getWidgetData,
  }),
  traefik: defineAction({
    input: traefikSchema.shape.config,
    handler: traefik.getWidgetData,
  }),
  hermes: defineAction({
    input: hermesSchema.shape.config,
    handler: hermes.getWidgetData,
  }),
  iframe: defineAction({
    input: iframeSchema.shape.config,
    handler: iframe.getWidgetData,
  }),
  zhermex: defineAction({
    input: zhermexSchema.shape.config,
    handler: zhermex.getWidgetData,
  }),
  dockstack: defineAction({
    input: dockstackSchema.shape.config,
    handler: dockstack.getWidgetData,
  }),
}
