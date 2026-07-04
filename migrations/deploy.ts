//Neccesary Imports
import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Sign } from "../target/types/sign";
import { publicKey } from "@coral-xyz/anchor/dist/cjs/utils";

//Making "sign the provider"
describe("Signing...", () => {
  const provider = anchor.AnchorProvider.env(); //creating a provider element
  anchor.setProvider(provider); // setting our variable as the provider

  //Creating a workspace that will help call wallet function
  const program = anchor.workspace.Sign as Program<Sign>;

  
  it("The Tx Would Be: ", async () => {
    const balance = (await provider.connection.getBalance(provider.wallet.publicKey)) / anchor.web3.LAMPORTS_PER_SOL
    //calls the wallet function from the rust file
    const tx = await program.methods
      .wallet()
      //makes the signer the public key of the wallet
      .accounts({
        signer: provider.wallet.publicKey,
      })
      .rpc();

    console.log("The Wallet Address: ", provider.wallet.publicKey.toBase58());
    console.log("Remaining Sol Balance: ",  balance, "SOL")
    console.log("Transaction signature:", tx);
  });
});