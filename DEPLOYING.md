# Manual Deployment Instructions

You may encounter an error when deploying from your local machine for the first time.

If you see the error:
`Error: Cannot deploy a web framework from source because the experiment webframeworks is not enabled.`

Please run the following command in your terminal once to enable this feature on your computer:
```bash
firebase experiments:enable webframeworks
```

After enabling this feature, you can deploy your application successfully with:
```bash
firebase deploy --only hosting
```
