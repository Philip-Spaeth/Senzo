// opcuaClient.js
const { OPCUAClient, AttributeIds } = require("node-opcua");

const endpointUrl = "opc.tcp://localhost:53530/OPCUA/SimulationServer"; // Passe ggf. die IP/Port an

async function readNodeValue(nodeId) {
    const client = OPCUAClient.create({ endpointMustExist: false });
    await client.connect(endpointUrl);

    const session = await client.createSession();

    const dataValue = await session.read({
        nodeId: nodeId,
        attributeId: AttributeIds.Value
    });

    await session.close();
    await client.disconnect();

    return dataValue.value.value;
}

module.exports = { readNodeValue };
