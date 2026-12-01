# dotto-fixture

A tiny repo for trying [Dotto for Jira](https://github.com/natalietdg/dotto-for-jira). It holds one contract file, `src/order.dto.ts`, and the Dotto check in `.github/workflows/dotto.yml`.

To see the check: open a PR from a branch named after a Jira issue (like `kan-13-nullable-price`) that changes `price: number` to `price: number | null`. The check fails until someone acknowledges the change on that issue in Jira.
