import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "a0d74b093ac24ed5a8ba8ead2a049350"
                        },
                        "src_server_script_ts": {
                            "table": "sys_module",
                            "id": "8ecad344f7a2472da1471f8e20fe0aa8"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "a45eff1b661b4b82bbe35de89488d055"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "061e1c1ea2144ab1966058f3e931153c"
                        }
                    };
                composite: [
                        {
                            "table": "sys_module",
                            "id": "b0f6af5d0a784186beb8e00d9a934651",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "index.js"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "bd8b099c1da74800a68dde9f07d45f00",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "cyclonedx/bom.json"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "71cbfa3ce85141be9dd81d3c5e28fda2",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "package.json"
                            }
                        }
                    ];
            }
        }
    }
}
