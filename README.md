# The farmer data problem #

## How to set up application& ##

**Document:** `FRONTEND.md`  


### Core stack
- **Language:** TypeScript



## 2. Application Objectives
1. Analsye the farmer data
2. determine values such as 
    - **Total Weight Gain**
    - **Average Weight Gain**
    - **Highest singleGain**
    - **Flag any week with weigth loss**



# Application Architecture
```text
PGA/
|--- Task A
|    |---dist
|    |---node modules
|    |---src
|    |---|----index.ts
|    |---|----test.ts
|    |---gtiignore
|    |---package.json
|    |---package-lock.json
|    |---tsconfig.json
|____gitignore
|____README.md

```

# How to run the application 
**step 1** npm run build
**step 2** node dist/index.js **or dist/[name of the file you want to run]**