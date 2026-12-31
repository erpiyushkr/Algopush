# DNS and email before the move to Cloudflare Workers

The switch was made on 31 December 2026, 11:48 IST. The five records marked "replaced" were deleted then.

Read on 31 December 2026 from the Cloudflare dashboard (14 records) and compared with `dig @ashton.ns.cloudflare.com`. Both agree.
All records are "DNS only". There is no AAAA, CAA or DMARC record.

| Name | Type | Value | TTL | In the move |
| --- | --- | --- | --- | --- |
| algopush.com | A | 185.199.108.153 | Auto | replaced |
| algopush.com | A | 185.199.109.153 | Auto | replaced |
| algopush.com | A | 185.199.110.153 | Auto | replaced |
| algopush.com | A | 185.199.111.153 | Auto | replaced |
| www | CNAME | erpiyushkr.github.io | Auto | replaced |
| 5cdb524891b3921942be8188edc2803d | CNAME | verify.bing.com | Auto | keep |
| algopush.com | MX 28 | route1.mx.cloudflare.net | Auto | keep |
| algopush.com | MX 58 | route2.mx.cloudflare.net | Auto | keep |
| algopush.com | MX 42 | route3.mx.cloudflare.net | Auto | keep |
| algopush.com | TXT | google-site-verification=RoAq7kwTIbGIGTNw-LiX8ik1kCy6Ltm5n8OLOgDLbLM | 1 hour | keep |
| algopush.com | TXT | pinterest-site-verification=a0dab91d2e26823f8409e9af03c51300 | Auto | keep |
| algopush.com | TXT | v=spf1 include:_spf.mx.cloudflare.net ~all | Auto | keep |
| cf2024-1._domainkey | TXT | the DKIM key, see below | Auto | keep |
| _github-pages-challenge-erpiyushkr | TXT | 9b79058a61300f6864cb6ac45f77ea | Auto | keep |

DKIM value, in two strings:

```text
"v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiweykoi+o48IOGuP7GR3X0MOExCUDY/BCRHoWBnh3rChl7WhdyCxW3jgq1daEjPPqoi7sJvdg5hEQVsgVRQP4DcnQDVjGMbASQtrY4WmB1VebF+RPJB2ECPsEDTpeiI5ZyUAwJaVX7r6bznU67g7LvFq35yIo4sdlmtZGV+i0H4cpYH9+3JJ78k" "m4KXwaf9xUJCWF6nxeD+qG6Fyruw1Qlbds2r85U9dkNDVAS3gioCvELryh1TxKGiVTkg4wqHTyHfWsp7KD3WQHYJn0RyfJJu6YEmL77zonn7p2SRMvTMP3ZEXibnC9gz3nnhR6wcYL8Q7zXypKTMD58bTixDSJwIDAQAB"
```

## Email

Cloudflare Email Routing is on and its records are locked. contact@, hr@, piyush@, transport@ and every other address at algopush.com are forwarded to the owner's mailbox. The move does not touch this.

## How to go back

1. In Workers & Pages, open `algopush`, and remove the two custom domains `algopush.com` and `www.algopush.com`.
2. Add the four A records and the `www` CNAME from the table again, "DNS only".
3. Turn off the redirect rule from www.

GitHub Pages still builds the old site from the `main` branch, so it answers again as soon as DNS is back. Keep the branch and the `CNAME` file until the new host has proved itself.
