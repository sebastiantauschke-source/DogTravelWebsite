/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    /** true, wenn die aktuelle Anfrage ein gültiges Admin-Session-Cookie mitbringt. */
    isAdmin: boolean;
  }
}
