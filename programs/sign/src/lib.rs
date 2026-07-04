use anchor_lang::prelude::*;

declare_id!("8kDtGGxKBmw9zxktSTzvsrzfm6yM8z9UcVWZiMk1wT8F");

#[program]
pub mod sign {
    use super::*;

    pub fn wallet(ctx: Context<Wallet>) -> Result<()> {
        msg!("Hello Solana Blockchain");
        msg!("Signer is {}", ctx.accounts.signer.key());
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Wallet<'info>{ 
    pub signer : Signer<'info>,
}

