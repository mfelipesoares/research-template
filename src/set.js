// src/set.js
import { $ } from "bun";

async function prepareBuild() {
    try {
        await $`rm -rf ./build`;
        await $`mkdir -p ./build`;
        await $`bun build ./src/components/index.js --outfile=./src/researchTemplate.min.js --minify`;
        await $`cp -r ./src/libs/ ./build/libs/`;
        await $`cp -r ./src/worker.js ./build/`;
        await $`cp -r ./src/server/ ./build/`;
        await $`cp -r ./src/data/ ./src/researchTemplate.min.js ./src/index.html ./build/`;
        
        console.log("✅ Complete build for production.");
    } catch (erro) {
        console.error("❌ Erro:", erro.message);
    }
}

prepareBuild();