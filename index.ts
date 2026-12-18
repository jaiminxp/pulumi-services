import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";
import { FmFrontend } from './services/frontend'

function main() {
    new FmFrontend({
        Name: "example",
        Product: "devops-course"
    })
}

main()
